import type { LucideIcon } from "lucide-react";
import {
  Cloud,
  ArrowRightLeft,
  LayoutGrid,
  Brain,
  ShieldCheck,
  GitBranch,
  Lock,
  Smartphone,
  AppWindow,
  Code2,
  Layers,
  Wifi,
  Palette,
  Monitor,
  Server,
  RefreshCw,
  Headphones,
  Radio,
  Megaphone,
  CloudCog,
  Building2,
} from "lucide-react";

export interface ServiceItem {
  title: string;
  icon: LucideIcon;
  color: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Cloud Services",
    items: [
      { title: "Amazon Web Services", icon: Cloud, color: "from-orange-400 to-orange-600" },
      { title: "Cloud Migration & Modernization", icon: ArrowRightLeft, color: "from-blue-400 to-blue-600" },
      { title: "Cloud Architecture Review", icon: LayoutGrid, color: "from-cyan-400 to-cyan-600" },
      { title: "Gen AI", icon: Brain, color: "from-purple-400 to-purple-600" },
      { title: "Security & Compliance", icon: ShieldCheck, color: "from-green-400 to-green-600" },
      { title: "DevOps", icon: GitBranch, color: "from-teal-400 to-teal-600" },
      { title: "Cybersecurity", icon: Lock, color: "from-red-400 to-red-600" },
    ],
  },
  {
    title: "IT Software Consultancy",
    items: [
      { title: "Mobile App Development", icon: Smartphone, color: "from-blue-500 to-indigo-600" },
      { title: "Native App Development", icon: AppWindow, color: "from-violet-400 to-violet-600" },
      { title: "Software Development", icon: Code2, color: "from-mskp-orange to-orange-600" },
      { title: "Cross Platform Development", icon: Layers, color: "from-pink-400 to-pink-600" },
      { title: "IOT Development", icon: Wifi, color: "from-emerald-400 to-emerald-600" },
      { title: "UI & UX Designing", icon: Palette, color: "from-fuchsia-400 to-fuchsia-600" },
      { title: "Frontend Development", icon: Monitor, color: "from-sky-400 to-sky-600" },
      { title: "Backend Development", icon: Server, color: "from-slate-500 to-slate-700" },
    ],
  },
  {
    title: "Digital & IT Solutions",
    items: [
      { title: "Digital Transformation", icon: RefreshCw, color: "from-blue-400 to-mskp-navy" },
      { title: "Managed IT Services", icon: Headphones, color: "from-cyan-500 to-blue-600" },
      { title: "Streaming Services", icon: Radio, color: "from-rose-400 to-rose-600" },
      { title: "Digital Marketing Services", icon: Megaphone, color: "from-amber-400 to-amber-600" },
      { title: "Cloud Engineering", icon: CloudCog, color: "from-indigo-400 to-indigo-600" },
      { title: "Managed Service Provider", icon: Building2, color: "from-mskp-navy to-blue-800" },
    ],
  },
];
