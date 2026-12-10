"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Building2, BookOpen, Users } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { routes } from "@/data/navigation";

const previews = [
  {
    title: "About Us",
    desc: "Learn who we are and what drives MSKP Technologies.",
    href: routes.about,
    icon: Users,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Services",
    desc: "Cloud, AI, software, and digital solutions under one roof.",
    href: routes.services,
    icon: Briefcase,
    color: "from-mskp-orange to-amber-500",
  },
  {
    title: "Industries",
    desc: "Sector-focused technology for diverse business domains.",
    href: routes.industries,
    icon: Building2,
    color: "from-purple-500 to-indigo-600",
  },
  {
    title: "Resources",
    desc: "Insights, case studies, portfolio, and AI solutions.",
    href: routes.resources,
    icon: BookOpen,
    color: "from-emerald-500 to-teal-600",
  },
];

export default function HomePreview() {
  return (
    <section className="py-24 bg-mskp-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="text-center mb-14">
          <span className="text-mskp-orange font-semibold tracking-widest text-sm uppercase">
            Explore
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mskp-navy mt-3">
            Discover <span className="text-mskp-orange">MSKP</span>
          </h2>
        </MotionWrapper>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previews.map((item, i) => (
            <MotionWrapper key={item.title} delay={i * 0.1}>
              <Link href={item.href}>
                <motion.div
                  whileHover={{ y: -8, boxShadow: "0 16px 48px rgba(10,30,61,0.12)" }}
                  className="group bg-white rounded-2xl p-6 shadow-mskp-card border border-gray-100 h-full"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-mskp-navy group-hover:text-mskp-orange transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-mskp-text-light text-sm mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-4 text-mskp-orange text-sm font-semibold">
                    View page <ArrowRight size={14} />
                  </span>
                </motion.div>
              </Link>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
