import type { LucideIcon } from "lucide-react";
import {
  RefreshCw,
  Code2,
  Layers,
  Brain,
  Database,
  Cloud,
  Building2,
  Smartphone,
  Server,
  Users,
  GraduationCap,
  Receipt,
  Settings,
  ShieldCheck,
  Heart,
  UserCog,
} from "lucide-react";

export interface TabbedService {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  tags: string[];
}

export interface EnterpriseSolution {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  gradient: string;
}

export const homeStats = [
  { value: 5, suffix: "+", label: "Years In Business", highlight: true },
  { value: 50, suffix: "+", label: "Projects Delivered", highlight: false },
  { value: 30, suffix: "+", label: "Happy Clients", highlight: false },
  { value: 10, suffix: "+", label: "Countries Served", highlight: true },
];

export const tabbedServices: TabbedService[] = [
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    icon: RefreshCw,
    description:
      "We help organizations modernize legacy systems, streamline operations, and adopt cloud-native architectures — enabling faster innovation and measurable business outcomes.",
    tags: [
      "Custom Software Development",
      "Legacy App Modernization",
      "Technology Consulting",
      "IoT",
      "Enterprise App Integration",
    ],
  },
  {
    id: "custom-app",
    title: "Custom App Development",
    icon: Code2,
    description:
      "Tailor-made web and mobile applications built with modern frameworks — designed for performance, scalability, and seamless user experiences across platforms.",
    tags: [
      "Web Applications",
      "Mobile Apps",
      "API Development",
      "Microservices",
      "Progressive Web Apps",
    ],
  },
  {
    id: "product-engineering",
    title: "Product Engineering",
    icon: Layers,
    description:
      "End-to-end product development from ideation to launch — MVPs, feature roadmaps, and continuous delivery pipelines that bring your vision to market faster.",
    tags: [
      "MVP Development",
      "Agile Delivery",
      "QA & Testing",
      "DevOps",
      "Product Strategy",
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    icon: Brain,
    description:
      "Harness the power of artificial intelligence and machine learning to automate workflows, gain predictive insights, and build intelligent products that learn and adapt.",
    tags: [
      "Gen AI Solutions",
      "Machine Learning",
      "NLP & Chatbots",
      "Computer Vision",
      "AI Integration",
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    icon: Database,
    description:
      "Robust data pipelines, warehouses, and analytics platforms that turn raw data into actionable business intelligence and real-time dashboards.",
    tags: [
      "Data Warehousing",
      "ETL Pipelines",
      "Business Intelligence",
      "Big Data",
      "Real-time Analytics",
    ],
  },
  {
    id: "cloud-migration",
    title: "Cloud Migration Services",
    icon: Cloud,
    description:
      "Seamless migration to AWS, Azure, or GCP with zero downtime strategies — architecture review, containerization, and cost optimization built in.",
    tags: [
      "AWS",
      "Azure",
      "GCP",
      "Cloud Architecture",
      "Cost Optimization",
    ],
  },
  {
    id: "erp",
    title: "ERP",
    icon: Building2,
    description:
      "Enterprise resource planning solutions that unify finance, HR, supply chain, and operations — custom-built or integrated with leading ERP platforms.",
    tags: [
      "ERP Development",
      "SAP Integration",
      "Workflow Automation",
      "Reporting",
      "Custom Modules",
    ],
  },
];

export const enterpriseSolutions: EnterpriseSolution[] = [
  {
    id: "erp",
    title: "ERP Development Services",
    icon: Building2,
    description:
      "Custom ERP solutions that unify your business processes — finance, inventory, HR, and operations — into one powerful, scalable platform tailored to your workflow.",
    gradient: "from-blue-600 via-indigo-600 to-mskp-navy",
  },
  {
    id: "wms",
    title: "Warehouse Management System (WMS)",
    icon: Server,
    description:
      "Streamline inventory tracking, order fulfillment, and logistics with intelligent warehouse management systems designed for real-time visibility and efficiency.",
    gradient: "from-emerald-500 via-teal-600 to-cyan-700",
  },
  {
    id: "crm",
    title: "Enterprise CRM",
    icon: Users,
    description:
      "Build stronger customer relationships with custom CRM platforms — lead management, sales pipelines, and analytics that drive revenue growth.",
    gradient: "from-mskp-orange via-amber-500 to-orange-600",
  },
  {
    id: "lms",
    title: "Learning Management System (LMS)",
    icon: GraduationCap,
    description:
      "Deliver engaging training and certification programs with scalable LMS platforms — course management, progress tracking, and interactive learning modules.",
    gradient: "from-purple-500 via-violet-600 to-indigo-700",
  },
  {
    id: "sbs",
    title: "Spot Billing Solution (SBS)",
    icon: Receipt,
    description:
      "Mobile-first billing and invoicing solutions for field operations — real-time data capture, offline sync, and seamless integration with your backend systems.",
    gradient: "from-rose-500 via-pink-600 to-red-600",
  },
  {
    id: "mobile",
    title: "Enterprise Mobile Apps",
    icon: Smartphone,
    description:
      "Secure, cross-platform mobile applications for enterprise workflows — from employee portals to customer-facing apps with offline capabilities.",
    gradient: "from-sky-500 via-blue-600 to-mskp-navy",
  },
];

export const trustedClients = [
  "TechVision",
  "CloudNova",
  "MediCore",
  "FinEdge",
  "RetailPro",
  "LogiTrack",
  "EduSmart",
  "GreenEnergy",
  "DataPulse",
  "SecureNet",
];

export interface WhyChooseFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export const whyChooseFeatures: WhyChooseFeature[] = [
  {
    title: "Tailored Innovation",
    description:
      "Custom-built solutions designed around your unique business goals — not one-size-fits-all templates.",
    icon: Settings,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Expertise You Can Trust",
    description:
      "A seasoned team of developers, architects, and consultants with deep domain knowledge across industries.",
    icon: Users,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Quality and Security",
    description:
      "Rigorous QA processes, secure coding practices, and compliance-ready architectures built into every project.",
    icon: ShieldCheck,
    color: "from-mskp-orange to-amber-500",
  },
  {
    title: "Ongoing Support",
    description:
      "Dedicated post-launch support, maintenance, and continuous improvement to keep your systems running smoothly.",
    icon: Heart,
    color: "from-pink-500 to-rose-500",
  },
];

export const customerCentricFeature = {
  title: "Customer-Centric Approach",
  description:
    "We put your business needs first — collaborating closely from discovery to delivery to ensure solutions that truly drive results.",
  icon: UserCog,
};

export interface AIImpactStat {
  value: number;
  suffix: string;
  label: string;
  highlight: boolean;
  decimals?: number;
}

export const aiImpactStats: AIImpactStat[] = [
  { value: 4.8, suffix: "/5", label: "Customer Ratings", highlight: true, decimals: 1 },
  { value: 50, suffix: "+", label: "Full-time Specialists", highlight: false },
  { value: 5, suffix: "+", label: "Years Experience", highlight: true },
  { value: 96, suffix: "%", label: "Client Retention", highlight: false },
];

export interface Award {
  id: string;
  title: string;
  platform: string;
  year: string;
  color: string;
}

export const awards: Award[] = [
  {
    id: "clutch",
    title: "Top App Development Company",
    platform: "Clutch",
    year: "2025",
    color: "from-red-600 to-red-800",
  },
  {
    id: "software-suggest",
    title: "Customer Choice Award",
    platform: "Software Suggest",
    year: "2025",
    color: "from-blue-600 to-blue-800",
  },
  {
    id: "appfutura",
    title: "Top Software Developers",
    platform: "AppFutura",
    year: "2024",
    color: "from-mskp-navy to-blue-900",
  },
  {
    id: "goodfirms",
    title: "Best IT Services Provider",
    platform: "GoodFirms",
    year: "2025",
    color: "from-emerald-600 to-teal-700",
  },
  {
    id: "designrush",
    title: "Top AI Development Company",
    platform: "DesignRush",
    year: "2024",
    color: "from-purple-600 to-indigo-700",
  },
  {
    id: "topdevelopers",
    title: "Leading Cloud Solutions Partner",
    platform: "TopDevelopers",
    year: "2025",
    color: "from-mskp-orange to-orange-700",
  },
];
