import type { NavigationItem, Project, ExpertiseItem } from "./types";

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { id: "projects",  label: "Projects",  scrollRatio: 0.25 },
  { id: "expertise", label: "Expertise", scrollRatio: 0.50 },
  { id: "about",     label: "About",     scrollRatio: 0.95 },
  { id: "contact",   label: "Manifesto", scrollRatio: 3.50 },
];

export const PROJECTS_DATA: Project[] = [
  { title: "Nova", category: "Web", description: "Scalable interface system.", tags: ["React", "GSAP"] },
  { title: "Orbit", category: "Web3", description: "Decentralized asset pipeline.", tags: ["Solidity", "Vite"] },
];

export const EXPERTISE_DATA: ExpertiseItem[] = [
  { title: "UI/UX", percentage: 95, description: "High-end design systems." },
  { title: "Automation", percentage: 90, description: "Automated execution layer." },
];
