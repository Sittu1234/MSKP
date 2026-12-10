"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Smartphone,
  Palette,
  ShieldCheck,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import MotionWrapper from "./MotionWrapper";

const solutions = [
  {
    icon: Brain,
    title: "Gen AI & Machine Learning",
    desc: "Intelligent automation and AI-powered products that give your business a competitive edge.",
    gradient: "from-purple-600 to-indigo-700",
    span: "lg:col-span-2 lg:row-span-2",
    large: true,
  },
  {
    icon: Cloud,
    title: "Cloud Engineering",
    desc: "AWS, Azure & GCP — migration, architecture, and DevOps at scale.",
    gradient: "from-blue-600 to-cyan-600",
    span: "lg:col-span-2",
    large: false,
  },
  {
    icon: Smartphone,
    title: "Web & Mobile Apps",
    desc: "React, Next.js, Flutter — pixel-perfect apps for every platform.",
    gradient: "from-mskp-orange to-amber-500",
    span: "",
    large: false,
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centered interfaces that convert and delight.",
    gradient: "from-pink-500 to-rose-600",
    span: "",
    large: false,
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "End-to-end security audits, compliance, and threat protection.",
    gradient: "from-emerald-600 to-teal-600",
    span: "",
    large: false,
  },
  {
    icon: RefreshCw,
    title: "Digital Transformation",
    desc: "Modernize legacy systems and accelerate your digital journey.",
    gradient: "from-mskp-navy to-blue-800",
    span: "lg:col-span-2",
    large: false,
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          number="02"
          label="What We Build"
          title="Core"
          highlight="Solutions"
          description="Focused expertise across the technologies that matter most to modern businesses."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(160px,auto)]">
          {solutions.map((item, i) => (
            <MotionWrapper key={item.title} delay={i * 0.08} className={item.span}>
              <motion.a
                href="#contact"
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col justify-between h-full min-h-[160px] rounded-2xl overflow-hidden p-6 shadow-mskp-card border border-gray-100 ${
                  item.large ? "min-h-[340px]" : ""
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-[0.07] group-hover:opacity-[0.12] transition-opacity`}
                />
                <div className="relative">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-mskp-soft mb-4`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3
                    className={`font-bold text-mskp-navy mb-2 ${
                      item.large ? "text-xl sm:text-2xl" : "text-base"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-mskp-text-light text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="relative mt-4 text-mskp-orange opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </motion.a>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
