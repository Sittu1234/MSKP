"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import PageBreadcrumb from "./PageBreadcrumb";
import { industries } from "@/data/industries";

export default function IndustriesHero() {
  return (
    <section className="relative pt-28 overflow-hidden">
      <div className="relative min-h-[320px] sm:min-h-[380px]">
        <Image
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80"
          alt="Industries we serve"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-mskp-navy/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24">
          <PageBreadcrumb label="Industries" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <p className="text-mskp-orange font-semibold tracking-[0.2em] text-xs uppercase">
              Sectors We Serve
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
              Industries We <span className="text-mskp-orange">Transform</span>
            </h1>
            <p className="text-white/70 text-lg mt-4 leading-relaxed">
              Tailored technology solutions across diverse industries to drive
              innovation and growth.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10 pb-8">
        <div className="bg-white rounded-2xl shadow-mskp-heavy border border-gray-100 p-4 sm:p-6 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="flex flex-col items-center text-center p-3 rounded-xl hover:bg-mskp-gray transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${industry.gradient} flex items-center justify-center mb-2`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-mskp-navy leading-tight">
                  {industry.title.split(" ")[0]}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
