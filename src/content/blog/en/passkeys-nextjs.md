---
key: passkeys-nextjs
title: "Passkeys in Next.js in 15 Minutes"
description: "Passwordless login with Face ID or a fingerprint in the Next.js App Router: four route handlers, two buttons and SimpleWebAuthn. No auth service."
h1: "Passkeys in Next.js in 15 minutes (App Router + SimpleWebAuthn)"
published: 2026-12-01
faqs:
  - q: What is a passkey?
    a: It's a key pair your device creates for one site. The private key stays on the phone or laptop, locked behind Face ID, a fingerprint or the device PIN. Your server only stores the public key. There's no password to steal, and a fake login page can't use it because the key only works on your real domain.
  - q: Do I still need passwords?
    a: Not for the login itself, but you need some way to create the account and to recover it if the user loses every device. Most sites keep email or a password as the first step and offer "add a passkey" once the user is inside. That's what this example does.
  - q: Does it work on localhost without HTTPS?
    a: Yes. Browsers treat localhost as a secure origin, so WebAuthn works there. In production you need HTTPS, and RP_ID must be your real domain.
  - q: Why is the counter always 0?
    a: Passkeys synced through iCloud Keychain or Google Password Manager don't use the signature counter, so they always send 0. SimpleWebAuthn accepts that. Save the value anyway, because hardware keys like a YubiKey do increase it.
  - q: Should I use NextAuth or Clerk instead?
    a: If you already use one of them, turn on its passkey support. If your app has its own users table, the four routes in this post are all you need, and you don't add a dependency that owns your sessions.
---
For a while now I've noticed more and more apps pushing passkeys. They offer one when you sign in, they nag you to turn it on... It's not new, of course, but that's where things are heading. And I get it: instead of typing a password you get in with your PIN, fingerprint or face, depending on the device you're on. It saves time and, honestly, it has saved me more than once when I forgot a password.

The good news is that it's pretty simple to add in Next.js. I built it as [a small open repo](https://github.com/xWickz/passkeys-test) with Next.js 16, React 19, Prisma and Postgres, and the code below comes from there, cut down to the parts that matter.

## Install

```bash
pnpm add @simplewebauthn/server @simplewebauthn/browser
```

Add three variables to `.env`:

```bash
RP_ID=localhost                 # your domain, no https:// and no port
ORIGIN=http://localhost:3000    # the full origin, with port
SESSION_SECRET=                 # openssl rand -hex 32
```

## The table

One user can have several passkeys (phone, laptop, YubiKey), so they go in their own table. A second table keeps each challenge until it's used:

```prisma
model Passkey {
  id         String   @id          // credential ID from the browser
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  publicKey  Bytes
  counter    BigInt
  transports String[]
  createdAt  DateTime @default(now())
}

model Challenge {
  id        String   @id // the challenge itself
  expiresAt DateTime
}
```

## Login: the two routes

The options route creates a random challenge, saves it in the database and also puts it in a cookie so the browser sends it back:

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

**Why the database and not just the cookie?** The browser can set any cookie it wants. With only a cookie, someone who captured one login request can send it again with the cookie set to the challenge inside it, and it verifies every time: synced passkeys always send counter 0, so the counter check doesn't catch it. Deleting the challenge when it's used makes every login work only once. (Thanks to the reader who reported this on dev.to; the first version of this post had the bug.)

The verify route finds the passkey by its ID, checks the signature and opens the session:

```ts
// app/api/auth/passkey/login-verify/route.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyAuthenticationResponse } from "@simplewebauthn/server";
import { prisma } from "@/lib/prisma";
import { createSessionValue } from "@/lib/session";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const expectedChallenge = req.cookies.get("auth_challenge")?.value;
  // deleteMany is atomic: if two requests arrive with the same challenge, only one gets count 1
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

Registration works the same way. `register-options` calls `generateRegistrationOptions` with the logged-in user's ID and name, and `register-verify` calls `verifyRegistrationResponse` and saves `registrationInfo.credential` to the table. Both routes must check the session first, or anyone could attach a passkey to any account. The full files are [in the repo](https://github.com/xWickz/passkeys-test/tree/main/app/api/auth/passkey).

## The button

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
      if ((err as Error).name !== "NotAllowedError") throw err; // user closed the prompt
    }
  }
  return <button onClick={login}>Sign in with a passkey</button>;
}
```

`startAuthentication` opens the Face ID, fingerprint or PIN prompt. The register button is the same with `startRegistration`.

## Things that break (and how to fix them)

- **"The RP ID is invalid for this domain".** `RP_ID` is only the domain: `example.com`, not `https://example.com` or `localhost:3000`. The port goes in `ORIGIN`.
- **It works on localhost and fails on Vercel.** Your preview URL is a different domain. Passkeys created on `my-app-git-x.vercel.app` don't work on `example.com`, and the other way round. Test on the real domain.
- **"Unknown passkey" after resetting the database.** The phone still has the old passkey. Delete it from the device's password manager and register again.
- **The publicKey comes back as garbage.** Save it as `Bytes` (`Buffer.from(credential.publicKey)`) and read it back with `new Uint8Array(...)`. Don't store it as base64 text unless you also decode it.
- **A default secret in the code.** If `SESSION_SECRET` has a fallback value in your repo, anyone who reads the repo can sign a session cookie for any user. Fail at startup if it's missing.

## Want help adding this to your app?

Passkeys are one of those features that look hard and take an afternoon once you see the flow. If you'd rather have someone else wire it into your Next.js app, [this is the kind of work I do](/en/?utm_source=blog&utm_campaign=passkeys-nextjs#projects).
