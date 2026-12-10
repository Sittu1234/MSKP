import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  FileText,
  BarChart3,
  Briefcase,
  Brain,
} from "lucide-react";

export interface ResourceLink {
  title: string;
  href: string;
  icon: LucideIcon;
}

export interface FeaturedArticle {
  title: string;
  href: string;
  gradient: string;
}

export const resourceLinks: ResourceLink[] = [
  { title: "Blog", href: "/resources", icon: BookOpen },
  { title: "Case Studies", href: "/resources", icon: FileText },
  { title: "Live BI Visualization", href: "/resources", icon: BarChart3 },
  { title: "Portfolio", href: "/resources", icon: Briefcase },
  { title: "AI Solutions", href: "/services", icon: Brain },
];

export const featuredArticles: FeaturedArticle[] = [
  {
    title: "How Cloud Migration Reduces IT Costs by 40%",
    href: "/contact",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Software Development Trends in 2026",
    href: "/contact",
    gradient: "from-mskp-orange to-amber-500",
  },
  {
    title: "How AI Improves Productivity in Manufacturing",
    href: "/contact",
    gradient: "from-purple-500 to-indigo-600",
  },
];

export const testimonial = {
  quote:
    "MSKP Technologies delivered our project on time with exceptional quality. Their team's expertise in cloud and AI solutions transformed our business operations.",
  name: "Rajesh Kumar",
  role: "CTO, TechVision Pvt. Ltd.",
  initials: "RK",
};
