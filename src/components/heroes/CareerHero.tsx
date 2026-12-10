"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Rocket, Users, TrendingUp } from "lucide-react";
import PageBreadcrumb from "./PageBreadcrumb";
import { routes } from "@/data/navigation";

const perks = [
  { icon: Rocket, text: "Innovation-led projects" },
  { icon: Users, text: "Collaborative culture" },
  { icon: TrendingUp, text: "Career growth paths" },
];

export default function CareerHero() {
  return (
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-mskp-navy via-mskp-navy-light to-mskp-orange/30" />
      <div className="absolute inset-0 hero-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageBreadcrumb label="Career" />
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Join Our <span className="text-mskp-orange">Team</span>
            </h1>
            <p className="text-white/75 text-lg mt-5 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Build your career with MSKP Technologies. Explore openings,
              culture, and growth opportunities in Noida.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">
              {perks.map((perk) => (
                <span
                  key={perk.text}
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full"
                >
                  <perk.icon size={16} className="text-mskp-orange" />
                  {perk.text}
                </span>
              ))}
            </div>
            <Link
              href={routes.contact}
              className="inline-flex items-center gap-2 mt-10 bg-mskp-orange text-white px-8 py-3.5 rounded-full font-bold shadow-mskp-orange hover:scale-105 transition-transform"
            >
              View Openings <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative h-72 sm:h-80 rounded-3xl overflow-hidden shadow-mskp-heavy border border-white/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
              alt="Life at MSKP"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 500px"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
