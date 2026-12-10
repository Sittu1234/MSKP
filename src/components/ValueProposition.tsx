"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { homeStats } from "@/data/homeSections";
import { useCountUp } from "@/hooks/useCountUp";
import { routes } from "@/data/navigation";

function StatCard({
  value,
  suffix,
  label,
  highlight,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  highlight: boolean;
  delay: number;
}) {
  const { count, ref } = useCountUp(value, 2.2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="text-center px-4 py-6"
    >
      <span
        ref={ref}
        className={`block text-4xl sm:text-5xl font-extrabold ${
          highlight ? "text-mskp-orange" : "text-mskp-navy"
        }`}
      >
        {count}
        {suffix}
      </span>
      <p className="text-mskp-text-light text-sm sm:text-base font-medium mt-2">
        {label}
      </p>
    </motion.div>
  );
}

export default function ValueProposition() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <MotionWrapper direction="left">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-mskp-navy leading-tight">
              <span className="text-mskp-orange">Struggling</span> to Modernize
              Legacy Systems and Keep Pace with AI Innovation?
            </h2>
            <p className="text-mskp-text-light text-base sm:text-lg leading-relaxed mt-6">
              MSKP Technologies is a trusted IT partner delivering smart
              software, cloud engineering, AI solutions, and digital
              transformation — helping businesses move faster, work smarter, and
              scale with confidence.
            </p>
            <p className="text-mskp-navy italic font-medium text-base sm:text-lg mt-5 leading-relaxed">
              From Idea to MVP — Safely, Securely, and with AI-driven Support —
              In As Little As 2 Weeks.
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href={routes.contact}
                className="inline-flex items-center gap-2 mt-8 bg-mskp-orange text-white px-8 py-4 rounded-full font-bold text-base shadow-mskp-orange hover:shadow-lg transition-shadow"
              >
                Discuss Your Project
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </MotionWrapper>

          <MotionWrapper direction="right" delay={0.15}>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {homeStats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl border border-gray-100 shadow-mskp-card bg-mskp-gray/50 ${
                    i === 0 || i === 3 ? "bg-white" : ""
                  }`}
                >
                  <StatCard
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                    highlight={stat.highlight}
                    delay={i * 0.12}
                  />
                </div>
              ))}
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
