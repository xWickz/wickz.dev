import type { Project } from "@/interfaces/personal-projects";

export const personalProjects: Project[] = [
  {
    id: "case-shell",
    href: "https://github.com/xWickz/CaseShell-Hackaton",
    demo: "https://caseshell.wickz.dev",
  },
  {
    id: "collections-dev",
    demo: "https://collections-dev.vercel.app/",
    href: "https://github.com/xWickz/collections.dev",
  },
  {
    id: "site-audit",
    demo: "https://audit.wickz.dev/",
  },
  {
    id: "notidev",
    demo: "https://notidev.vercel.app",
  },
  {
    id: "javascript-projects",
    href: "https://github.com/xWickz/proyectos-javascript",
    demo: "https://proyectosjs-wickz.netlify.app/",
  },
  {
    id: "google-translator-ai",
    href: "https://github.com/xWickz/google-translator-ai",
  },
  {
    id: "bcv-rate-shortcut",
    demo: "https://www.icloud.com/shortcuts/2a0b8f581a1f42eebe6bdd16c4f737f8",
  },
  {
    id: "mini-forum-game",
    href: "https://github.com/xWickz/5dg-rott",
    demo: "https://rott-guides.vercel.app/",
  },
  {
    id: "gd-search",
    href: "https://github.com/xWickz/gd-search",
  },
];

const covers = [
  { id: "case-shell", title: "CaseShell", image: "/featured-projects/caseshell-cover.webp", video: "/featured-projects/caseshell-demo.mp4" },
  { id: "collections-dev", title: "collections.dev", image: "/featured-projects/collections-cover.webp", video: "/featured-projects/collections-demo.mp4" },
  { id: "site-audit", title: "Site Audit", image: "/featured-projects/site-audit-cover.webp", video: undefined },
];

/** Destacados del home y de /lab/, con su portada. */
export const featuredProjects = covers.map((cover) => {
  const project = personalProjects.find((p) => p.id === cover.id);
  if (!project) throw new Error(`Falta el proyecto ${cover.id}`);
  return { ...project, ...cover };
});
