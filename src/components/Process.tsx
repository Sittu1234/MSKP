"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader";
import MotionWrapper from "./MotionWrapper";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discover",
    desc: "We understand your goals, users, and technical landscape.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    desc: "Architecture, wireframes, and a clear roadmap before a single line of code.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Develop",
    desc: "Agile sprints with transparent updates and rigorous quality checks.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Deliver",
    desc: "Launch, monitor, and scale — with ongoing support when you need it.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 bg-mskp-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 hero-grid" />

      <div className="relative max-w-6xl mx-auto px-5">
        <SectionHeader
          number="03"
          label="How We Work"
          title="Our"
          highlight="Process"
          description="A proven four-step approach that keeps projects on track and outcomes exceptional."
          dark
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, i) => (
            <MotionWrapper key={item.step} delay={i * 0.12}>
              <div className="relative group">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%+4px)] w-[calc(100%-8px)] h-px bg-white/10 z-0" />
                )}
                <motion.div
                  whileHover={{ y: -6 }}
                  className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 h-full"
                >
                  <span className="text-mskp-orange font-mono text-xs font-bold">
                    {item.step}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-mskp-orange/20 flex items-center justify-center mt-3 mb-4">
                    <item.icon className="w-5 h-5 text-mskp-orange" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
