import {
  House,
  Folder,
  BriefcaseBusiness,
  UserRound,
  GraduationCap,
} from "lucide-react";

export const navigationItems = [
  { label: "Overview", path: "/", icon: House },
  { label: "Projects", path: "/projects", icon: Folder },
  { label: "Experience", path: "/experience", icon: BriefcaseBusiness },
  { label: "About", path: "/about", icon: UserRound },
  { label: "Education", path: "/education", icon: GraduationCap },
];

export const socialItems = [
  {
    label: "GitHub",
    url: "https://github.com/P3dr0PRR",
    icon: "fa-github",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/pedrocadev",
    icon: "fa-linkedin",
  },
];