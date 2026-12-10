"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "./MotionWrapper";
import { aiImpactStats } from "@/data/homeSections";
import { useCountUp } from "@/hooks/useCountUp";

function ImpactStatCard({
  value,
  suffix,
  label,
  highlight,
  decimals = 0,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  highlight: boolean;
  decimals?: number;
  delay: number;
}) {
  const { count, ref } = useCountUp(value, 2.2, true, decimals);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="text-center px-4 py-5"
    >
      <span
        ref={ref}
        className={`block text-3xl sm:text-4xl font-extrabold ${
          highlight ? "text-mskp-orange" : "text-mskp-navy"
        }`}
      >
        {decimals > 0 ? count.toFixed(decimals) : count}
        {suffix}
      </span>
      <p className="text-mskp-text-light text-sm font-medium mt-1">{label}</p>
    </motion.div>
  );
}

export default function AIImpactStats() {
  return (
    <section className="py-20 sm:py-28 bg-mskp-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <MotionWrapper direction="left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-mskp-navy leading-tight">
              Enterprise-Ready AI Solutions That Deliver Measurable Impact
            </h2>
            <p className="text-mskp-text-light text-base sm:text-lg mt-5 leading-relaxed">
              MSKP Technologies brings together cloud engineering, AI/ML, and
              custom software expertise to help enterprises automate workflows,
              unlock data insights, and accelerate digital transformation with
              proven, scalable solutions.
            </p>
          </MotionWrapper>

          <MotionWrapper direction="right" delay={0.15}>
            <div className="relative">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-mskp-heavy p-6 sm:p-8 pr-24 sm:pr-32">
                <div className="grid grid-cols-2 gap-2 divide-x divide-y divide-gray-100">
                  {aiImpactStats.map((stat, i) => (
                    <ImpactStatCard
                      key={stat.label}
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                      highlight={stat.highlight}
                      decimals={stat.decimals}
                      delay={i * 0.1}
                    />
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="absolute -right-4 sm:-right-8 top-1/2 -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44"
              >
                <div className="absolute inset-0 rounded-full bg-mskp-orange/20 scale-110" />
                <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white shadow-mskp-heavy">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
                    alt="Professional business consultant"
                    fill
                    className="object-cover"
                    sizes="176px"
                  />
                </div>
              </motion.div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
