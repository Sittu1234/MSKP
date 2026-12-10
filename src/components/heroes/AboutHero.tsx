"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import PageBreadcrumb from "./PageBreadcrumb";

const highlights = [
  { value: "5+", label: "Years" },
  { value: "50+", label: "Projects" },
  { value: "30+", label: "Clients" },
];

export default function AboutHero() {
  return (
    <section className="relative pt-28 pb-16 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-mskp-orange/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageBreadcrumb label="About" dark={false} />
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-mskp-orange font-semibold tracking-[0.2em] text-xs uppercase">
              About MSKP
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-mskp-navy mt-3 leading-tight">
              Who We <span className="text-mskp-orange">Are</span>
            </h1>
            <p className="text-mskp-text-light text-lg mt-5 leading-relaxed max-w-lg">
              A forward-thinking IT company crafting innovative digital solutions
              for businesses worldwide — from startups to enterprises.
            </p>
            <div className="flex gap-8 mt-8 pt-8 border-t border-gray-100">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-extrabold text-mskp-navy">
                    {item.value}
                  </p>
                  <p className="text-mskp-text-light text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative h-[340px] sm:h-[400px]"
          >
            <div className="absolute top-0 right-0 w-[70%] h-[75%] rounded-2xl overflow-hidden shadow-mskp-heavy">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                alt="MSKP team"
                fill
                className="object-cover"
                sizes="400px"
                priority
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[55%] h-[55%] rounded-2xl overflow-hidden border-4 border-white shadow-mskp-card">
              <Image
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=700&q=80"
                alt="Technology innovation"
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
