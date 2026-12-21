import GitHub from "@/components/icons/GitHub.astro";
import Gmail from "@/components/icons/Gmail.astro";
import LinkedIn from "@/components/icons/LinkedIn.astro";
import X from "@/components/icons/X.astro";

import type { SocialMedia } from "@/interfaces/social-media";

export const socialMedia: readonly SocialMedia[] = [
  {
    label: "X",
    href: "https://x.com/wickzdev",
    Icon: X,
  },
  {
    label: "GitHub",
    href: "https://github.com/xWickz",
    Icon: GitHub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/santiago-griman/",
    Icon: LinkedIn,
  },
  {
    label: "Gmail",
    href: "mailto:hi@wickz.dev",
    Icon: Gmail,
  },
] as const;
