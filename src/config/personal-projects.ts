import Apple from "@/components/icons/Apple.astro";
import CSS from "@/components/icons/CSS.astro";
import HTML5 from "@/components/icons/HTML5.astro";
import JavaScript from "@/components/icons/JavaScript.astro";
import Nextjs from "@/components/icons/Nextjs.astro";
import React from "@/components/icons/React.astro";
import Supabase from "@/components/icons/Supabase.astro";
import TailwindCSS from "@/components/icons/TailwindCSS.astro";
import TypeScript from "@/components/icons/TypeScript.astro";
import Vue from "@/components/icons/Vue.astro";
import type { Project } from "@/interfaces/personal-projects";

export const personalProjects: Project[] = [
  // FEATURED
  {
    id: "case-shell",
    href: "https://github.com/xWickz/CaseShell-Hackaton",
    demo: "https://caseshell.wickz.dev",
    stack: [
      { label: "Next.js", Icon: Nextjs },
      { label: "Tailwind", Icon: TailwindCSS },
      { label: "TypeScript", Icon: TypeScript },
    ],
  },
  {
    id: "collections-dev",
    demo: "https://collections-dev.vercel.app/",
    href: "https://github.com/xWickz/collections.dev",
    stack: [
      { label: "Next.js", Icon: Nextjs },
      { label: "Tailwind", Icon: TailwindCSS },
      { label: "TypeScript", Icon: TypeScript },
    ],
  },
  // FEATURED

  // NORMAL
  {
    id: "site-audit",
    demo: "https://audit.wickz.dev/",
    newproject: true,
    stack: [
      { label: "Astro" },
      { label: "TypeScript", Icon: TypeScript },
    ],
  },
  {
    id: "notidev",
    demo: "https://notidev.vercel.app",
    href: "",
    stack: [
      { label: "Tanstack Start", Icon: React },
      { label: "Tailwind", Icon: TailwindCSS },
      { label: "TypeScript", Icon: TypeScript },
    ],
  },
  {
    id: "javascript-projects",
    href: "https://github.com/xWickz/proyectos-javascript",
    demo: "https://proyectosjs-wickz.netlify.app/",
    stack: [
      { label: "JavaScript", Icon: JavaScript },
      { label: "Tailwind", Icon: TailwindCSS },
      { label: "Vue", Icon: Vue },
      { label: "HTML", Icon: HTML5 },
    ],
  },
  {
    id: "google-translator-ai",
    href: "https://github.com/xWickz/google-translator-ai",
    stack: [
      { label: "JavaScript", Icon: JavaScript },
      { label: "HTML", Icon: HTML5 },
      { label: "CSS", Icon: CSS },
    ],
  },
  {
    id: "bcv-rate-shortcut",
    demo: "https://www.icloud.com/shortcuts/2a0b8f581a1f42eebe6bdd16c4f737f8",
    stack: [{ label: "Apple Shortcuts", Icon: Apple }],
  },
  {
    id: "mini-forum-game",
    href: "https://github.com/xWickz/5dg-rott",
    demo: "https://rott-guides.vercel.app/",
    stack: [
      { label: "Vue", Icon: Vue },
      { label: "Tailwind", Icon: TailwindCSS },
      { label: "JavaScript", Icon: JavaScript },
      { label: "Supabase", Icon: Supabase },
    ],
  },
  {
    id: "gd-search",
    href: "https://github.com/xWickz/gd-search",
    stack: [
      { label: "React", Icon: React },
      { label: "TypeScript", Icon: TypeScript },
      { label: "Tailwind", Icon: TailwindCSS },
    ],
  },
];

const covers = [
  { id: "case-shell", title: "CaseShell", image: "/featured-projects/caseshell-banner.webp", video: "/featured-projects/caseshell-demo.mp4" },
  { id: "collections-dev", title: "collections.dev", image: "/featured-projects/collections-banner-01.webp", video: "/featured-projects/collections-demo.mp4" },
  { id: "site-audit", title: "Site Audit", image: "/featured-projects/site-audit.webp", video: undefined },
];

/** Destacados del home y de /lab/, con su portada. */
export const featuredProjects = covers.map((cover) => {
  const project = personalProjects.find((p) => p.id === cover.id);
  if (!project) throw new Error(`Falta el proyecto ${cover.id}`);
  return { ...project, ...cover };
});
