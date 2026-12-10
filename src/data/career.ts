import type { LucideIcon } from "lucide-react";
import { Briefcase, Users, GraduationCap, Heart } from "lucide-react";

export interface CareerLink {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export const careerLinks: CareerLink[] = [
  {
    title: "Current Openings",
    description: "Explore open roles and grow with us.",
    href: "/career",
    icon: Briefcase,
  },
  {
    title: "Life @ MSKP",
    description: "A culture built on collaboration and innovation.",
    href: "/career",
    icon: Users,
  },
  {
    title: "Internships",
    description: "Kickstart your career with hands-on experience.",
    href: "/career",
    icon: GraduationCap,
  },
  {
    title: "Employee Benefits",
    description: "Perks and programs that put our people first.",
    href: "/career",
    icon: Heart,
  },
];

export const careerHighlights = [
  "50+ Team Members",
  "Flexible Work Culture",
  "Learning & Growth",
];
