---
key: passkeys-nextjs
title: "Passkeys en Next.js en 15 minutos"
description: "Login sin contraseña con Face ID o huella en Next.js: cuatro route handlers, dos botones y SimpleWebAuthn. Sin servicio de auth externo."
h1: "Passkeys en Next.js en 15 minutos (App Router + SimpleWebAuthn)"
published: 2026-12-01
faqs:
  - q: ¿Qué es una passkey?
    a: Es un par de llaves que tu dispositivo crea para un sitio. La llave privada se queda en el celular o la laptop, protegida por Face ID, la huella o el PIN del equipo. Tu servidor solo guarda la llave pública. No hay contraseña que robar, y una página de login falsa no puede usarla porque la llave solo funciona en tu dominio real.
  - q: ¿Sigo necesitando contraseñas?
    a: Para iniciar sesión no, pero necesitas alguna forma de crear la cuenta y de recuperarla si el usuario pierde todos sus dispositivos. La mayoría de los sitios dejan el correo o la contraseña como primer paso y ofrecen "agregar una passkey" cuando el usuario ya entró. Eso es lo que hace este ejemplo.
  - q: ¿Funciona en localhost sin HTTPS?
    a: Sí. Los navegadores tratan localhost como origen seguro, así que WebAuthn funciona ahí. En producción necesitas HTTPS, y RP_ID tiene que ser tu dominio real.
  - q: ¿Por qué el counter siempre es 0?
    a: Las passkeys que se sincronizan con el llavero de iCloud o con el gestor de contraseñas de Google no usan el contador de firmas, así que siempre envían 0. SimpleWebAuthn lo acepta. Guarda el valor igual, porque las llaves físicas como una YubiKey sí lo aumentan.
  - q: ¿No es mejor usar NextAuth o Clerk?
    a: Si ya usas uno de ellos, activa su soporte de passkeys. Si tu app tiene su propia tabla de usuarios, las cuatro rutas de este artículo son todo lo que necesitas, y no agregas una dependencia que se adueña de tus sesiones.
---
Hace tiempo vengo notando que cada vez más apps usan llaves de acceso. Te las ofrecen al iniciar sesión, te insisten para que las actives... No es algo nuevo, claro, pero la tendencia va para allá. Y lo entiendo: en vez de escribir la contraseña entras con el PIN, la huella o la cara, según el dispositivo que estés usando. Ahorras tiempo y, siendo honesto, más de una vez me ha salvado cuando se me olvidó la clave.

Lo bueno es que en Next.js se implementa de forma bastante sencilla. Lo armé en [un repo pequeño y abierto](https://github.com/xWickz/passkeys-test) con Next.js 16, React 19, Prisma y Postgres, y el código de abajo sale de ahí, recortado a lo importante.

## Instala

```bash
pnpm add @simplewebauthn/server @simplewebauthn/browser
```

Agrega tres variables al `.env`:

```bash
RP_ID=localhost                 # tu dominio, sin https:// y sin puerto
ORIGIN=http://localhost:3000    # el origen completo, con puerto
SESSION_SECRET=                 # openssl rand -hex 32
```

## La tabla

Un usuario puede tener varias passkeys (celular, laptop, YubiKey), así que van en su propia tabla. Una segunda tabla guarda cada reto hasta que se usa:

```prisma
model Passkey {
  id         String   @id          // ID de la credencial que manda el navegador
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  publicKey  Bytes
  counter    BigInt
  transports String[]
  createdAt  DateTime @default(now())
}

model Challenge {
  id        String   @id // el reto en sí
  expiresAt DateTime
}
```

## Login: las dos rutas

La ruta de opciones crea un reto aleatorio, lo guarda en la base de datos y también en una cookie para que el navegador lo devuelva:

```ts
// app/api/auth/passkey/login-options/route.ts
import { NextResponse } from "next/server";
import { generateAuthenticationOptions } from "@simplewebauthn/server";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const options = await generateAuthenticationOptions({ rpID: process.env.RP_ID! });
  await prisma.challenge.create({
    data: { id: options.challenge, expiresAt: new Date(Date.now() + 5 * 60 * 1000) },
  });
  const res = NextResponse.json(options);
  res.cookies.set("auth_challenge", options.challenge, {
    httpOnly: true, secure: true, sameSite: "lax", maxAge: 300,
  });
  return res;
}
```

**¿Por qué en la base de datos y no solo en la cookie?** El navegador puede poner la cookie que quiera. Con solo la cookie, alguien que capturó una petición de login puede reenviarla con la cookie igual al reto que trae dentro, y se verifica siempre: las passkeys sincronizadas mandan counter 0, así que el counter no lo detecta. Borrar el reto al usarlo hace que cada login sirva una sola vez. (Gracias al lector que lo reportó en dev.to; la primera versión de este post tenía el fallo.)

La ruta de verificación busca la passkey por su ID, revisa la firma y abre la sesión:

```ts
// app/api/auth/passkey/login-verify/route.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyAuthenticationResponse } from "@simplewebauthn/server";
import { prisma } from "@/lib/prisma";
import { createSessionValue } from "@/lib/session";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const expectedChallenge = req.cookies.get("auth_challenge")?.value;
  // deleteMany es atómico: si llegan dos peticiones con el mismo reto, solo una obtiene count 1
  const { count } = await prisma.challenge.deleteMany({
    where: { id: expectedChallenge ?? "", expiresAt: { gt: new Date() } },
  });
  if (count !== 1) return NextResponse.json({ error: "Expired" }, { status: 400 });

  const passkey = await prisma.passkey.findUnique({ where: { id: body.id } });
  if (!passkey) return NextResponse.json({ error: "Unknown passkey" }, { status: 404 });

  const { verified, authenticationInfo } = await verifyAuthenticationResponse({
    response: body,
    expectedChallenge,
    expectedOrigin: process.env.ORIGIN!,
    expectedRPID: process.env.RP_ID!,
    credential: {
      id: passkey.id,
      publicKey: new Uint8Array(passkey.publicKey),
      counter: Number(passkey.counter),
    },
  });
  if (!verified) return NextResponse.json({ error: "Bad signature" }, { status: 401 });

  await prisma.passkey.update({
    where: { id: passkey.id },
    data: { counter: BigInt(authenticationInfo.newCounter) },
  });
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("auth_challenge");
  res.cookies.set("user_session", createSessionValue(passkey.userId), {
    httpOnly: true, secure: true, sameSite: "lax", maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
```

El registro funciona igual. `register-options` llama a `generateRegistrationOptions` con el ID y el nombre del usuario que ya inició sesión, y `register-verify` llama a `verifyRegistrationResponse` y guarda `registrationInfo.credential` en la tabla. Las dos rutas tienen que revisar la sesión primero, o cualquiera podría agregar una passkey a cualquier cuenta. Los archivos completos están [en el repo](https://github.com/xWickz/passkeys-test/tree/main/app/api/auth/passkey).

## El botón

```tsx
"use client";
import { startAuthentication } from "@simplewebauthn/browser";

export function PasskeyLoginBtn() {
  async function login() {
    const options = await fetch("/api/auth/passkey/login-options", { method: "POST" }).then((r) => r.json());
    try {
      const answer = await startAuthentication({ optionsJSON: options });
      const res = await fetch("/api/auth/passkey/login-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answer),
      });
      if (res.ok) location.href = "/dashboard";
    } catch (err) {
      if ((err as Error).name !== "NotAllowedError") throw err; // el usuario cerró el aviso
    }
  }
  return <button onClick={login}>Entrar con passkey</button>;
}
```

`startAuthentication` abre el aviso de Face ID, huella o PIN. El botón de registro es igual, con `startRegistration`.

## Lo que falla (y cómo arreglarlo)

- **"The RP ID is invalid for this domain".** `RP_ID` es solo el dominio: `ejemplo.com`, no `https://ejemplo.com` ni `localhost:3000`. El puerto va en `ORIGIN`.
- **Funciona en localhost y falla en Vercel.** Tu URL de preview es otro dominio. Las passkeys creadas en `mi-app-git-x.vercel.app` no sirven en `ejemplo.com`, ni al revés. Prueba en el dominio real.
- **"Unknown passkey" después de borrar la base de datos.** El celular todavía tiene la passkey vieja. Bórrala del gestor de contraseñas del dispositivo y regístrala de nuevo.
- **La publicKey vuelve rota.** Guárdala como `Bytes` (`Buffer.from(credential.publicKey)`) y léela con `new Uint8Array(...)`. No la guardes como texto base64 a menos que también la decodifiques.
- **Un secreto por defecto en el código.** Si `SESSION_SECRET` tiene un valor de respaldo en tu repo, cualquiera que lea el repo puede firmar una cookie de sesión para cualquier usuario. Haz que la app falle al arrancar si falta.

## ¿Quieres ayuda para agregarlo a tu app?

Las passkeys son de esas cosas que parecen difíciles y salen en una tarde cuando entiendes el flujo. Si prefieres que alguien las integre en tu app de Next.js, [este es el tipo de trabajo que hago](/es/?utm_source=blog&utm_campaign=passkeys-nextjs#projects).
