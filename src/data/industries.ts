import type { LucideIcon } from "lucide-react";
import {
  Tv,
  Ship,
  Sprout,
  Wallet,
  HeartPulse,
  ShoppingBag,
  Plane,
} from "lucide-react";

export interface Industry {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  featured?: boolean;
}

export const industries: Industry[] = [
  {
    title: "Media & Advertising",
    description:
      "Enabling customer engagement through advanced technologies.",
    icon: Tv,
    gradient: "from-purple-600 via-pink-500 to-orange-500",
    featured: true,
  },
  {
    title: "Transportation & Logistics",
    description:
      "Shifting global transportation and logistics into a new gear.",
    icon: Ship,
    gradient: "from-blue-700 via-cyan-600 to-teal-500",
    featured: true,
  },
  {
    title: "Agritech",
    description:
      "Smart farming solutions powered by IoT, AI, and data analytics.",
    icon: Sprout,
    gradient: "from-green-600 via-emerald-500 to-lime-500",
  },
  {
    title: "Fintech",
    description:
      "Secure, scalable financial technology for the digital economy.",
    icon: Wallet,
    gradient: "from-indigo-600 via-blue-500 to-cyan-500",
  },
  {
    title: "Healthcare & Life Sciences",
    description:
      "Digital health platforms improving patient care and outcomes.",
    icon: HeartPulse,
    gradient: "from-rose-600 via-red-500 to-orange-400",
  },
  {
    title: "Retail & Commerce",
    description:
      "Omnichannel commerce experiences that drive sales and loyalty.",
    icon: ShoppingBag,
    gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
  },
  {
    title: "Travel & Hospitality",
    description:
      "Seamless digital experiences for modern travelers and guests.",
    icon: Plane,
    gradient: "from-sky-600 via-blue-500 to-indigo-600",
  },
];

export const featuredIndustries = industries.filter((i) => i.featured);
export const standardIndustries = industries.filter((i) => !i.featured);
