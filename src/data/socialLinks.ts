import type { SocialLink } from "../types";
import { personalInfo } from "./personalInfo";

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    url: personalInfo.github,
    icon: "github",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: personalInfo.linkedin,
    icon: "linkedin",
  },
  {
    id: "email",
    name: "Email",
    url: `mailto:${personalInfo.email}`,
    icon: "mail",
  },
];
