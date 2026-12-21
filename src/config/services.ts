import type { ServiceId } from "@/interfaces/services";

/** Servicios que se declaran en el JSON-LD del negocio (lib/schema.ts). */
export const services: { id: ServiceId }[] = [
  { id: "web-catalogs" },
  { id: "digital-menus" },
  { id: "landing-pages" },
  { id: "portfolios" },
  { id: "web-dev" },
  { id: "cross-platform" },
  { id: "web-audit" },
];
