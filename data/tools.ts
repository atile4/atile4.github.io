import type { IconType } from "react-icons";
import { FaAws, FaJava, FaDatabase } from "react-icons/fa";
import {
  SiPython, SiCplusplus, SiTypescript, SiJavascript, SiC, SiRust, SiGnubash, SiHtml5,
  SiGooglecloud, SiDocker, SiKubernetes, SiReact, SiNodedotjs, SiPostgresql, SiRedis,
  SiTerraform, SiGit, SiLinux, SiFastapi,
} from "react-icons/si";

export type Tool = { name: string; Icon: IconType; color: string };

// color "currentColor" keeps black logos readable in dark mode
export const languages: Tool[] = [
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Java", Icon: FaJava, color: "#E76F00" },
  { name: "C++", Icon: SiCplusplus, color: "#00599C" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#D4B600" },
  { name: "SQL", Icon: FaDatabase, color: "#5B7C99" },
  { name: "C", Icon: SiC, color: "#5C6BC0" },
  { name: "Rust", Icon: SiRust, color: "currentColor" },
  { name: "Bash", Icon: SiGnubash, color: "#4EAA25" },
  { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
];

export const technologies: Tool[] = [
  { name: "AWS", Icon: FaAws, color: "#E8870E" },
  { name: "GCP", Icon: SiGooglecloud, color: "#4285F4" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
  { name: "React", Icon: SiReact, color: "#2AA3C4" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#539E43" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
  { name: "Redis", Icon: SiRedis, color: "#D82C20" },
  { name: "Terraform", Icon: SiTerraform, color: "#7B42BC" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "Linux", Icon: SiLinux, color: "currentColor" },
  { name: "FastAPI", Icon: SiFastapi, color: "#05998B" },
];
