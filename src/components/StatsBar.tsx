"use client";

import { motion } from "framer-motion";
import MotionWrapper from "./MotionWrapper";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years of Excellence" },
  { value: "99%", label: "Client Satisfaction" },
];

export default function StatsBar() {
  return (
    <section className="relative z-10 -mt-16 mb-4">
      <div className="max-w-6xl mx-auto px-5">
        <MotionWrapper>
          <div className="bg-white rounded-2xl shadow-mskp-heavy border border-gray-100 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100 overflow-hidden">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-6 py-8 text-center"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-mskp-navy">
                  {stat.value}
                </p>
                <p className="text-mskp-text-light text-sm mt-1 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
