"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { routes } from "@/data/navigation";

interface PageHeroProps {
  label: string;
  title: string;
  highlight?: string;
  description: string;
  imageSrc?: string;
}

export default function PageHero({
  label,
  title,
  highlight,
  description,
  imageSrc,
}: PageHeroProps) {
  return (
    <section className="relative bg-gradient-hero pt-32 pb-20 overflow-hidden">
      {imageSrc && (
        <div className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={`${label} page hero`}
            fill
            className="object-cover opacity-35"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-mskp-navy/75" />
        </div>
      )}
      <div className="absolute inset-0 hero-grid opacity-60" />
      <div className="absolute inset-0 hero-aurora opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-white/50 mb-6"
        >
          <Link href={routes.home} className="hover:text-mskp-orange transition-colors">
            Home
          </Link>
          <ChevronRight size={14} />
          <span className="text-mskp-orange">{label}</span>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-mskp-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
            {label}
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            {title}{" "}
            {highlight && <span className="text-mskp-orange">{highlight}</span>}
          </h1>
          <p className="text-white/70 mt-4 max-w-2xl text-lg leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
