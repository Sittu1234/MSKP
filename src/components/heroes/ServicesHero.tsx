"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cloud, Brain, Code2 } from "lucide-react";
import PageBreadcrumb from "./PageBreadcrumb";
import { routes } from "@/data/navigation";

const pillars = [
  { icon: Cloud, label: "Cloud Services" },
  { icon: Code2, label: "Software Development" },
  { icon: Brain, label: "AI & Gen AI" },
];

export default function ServicesHero() {
  return (
    <section className="relative pt-28 pb-0 bg-mskp-navy overflow-hidden">
      <div className="absolute inset-0 hero-grid opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pb-16">
        <PageBreadcrumb label="Services" />
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Our <span className="text-mskp-orange">Services</span>
            </h1>
            <p className="text-white/70 text-lg mt-4 max-w-xl leading-relaxed">
              Comprehensive cloud, software, and digital solutions to power your
              business growth and innovation.
            </p>
            <Link
              href={routes.contact}
              className="inline-flex items-center gap-2 mt-8 bg-mskp-orange text-white px-6 py-3 rounded-full font-semibold text-sm shadow-mskp-orange hover:scale-105 transition-transform"
            >
              Get a Quote <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-white/10 shadow-mskp-heavy hidden sm:block"
          >
            <Image
              src="https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=800&q=80"
              alt="Technology services"
              fill
              className="object-cover"
              sizes="380px"
              priority
            />
          </motion.div>
        </div>
      </div>

      <div className="relative bg-mskp-navy-light border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid sm:grid-cols-3 gap-4">
          {pillars.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-3 bg-white/5 rounded-xl px-5 py-4 border border-white/10"
            >
              <div className="w-10 h-10 rounded-lg bg-mskp-orange/20 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-mskp-orange" />
              </div>
              <span className="text-white font-semibold text-sm">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
