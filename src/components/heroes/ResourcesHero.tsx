"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, FileText, ArrowRight } from "lucide-react";
import PageBreadcrumb from "./PageBreadcrumb";
import { routes } from "@/data/navigation";

export default function ResourcesHero() {
  return (
    <section className="relative pt-28 pb-16 bg-mskp-gray overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageBreadcrumb label="Resources" dark={false} />
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <p className="text-mskp-orange font-semibold tracking-[0.2em] text-xs uppercase">
              Knowledge Hub
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-mskp-navy mt-3 leading-tight">
              Knowledge &{" "}
              <span className="text-mskp-orange">Insights</span>
            </h1>
            <p className="text-mskp-text-light text-lg mt-4 leading-relaxed">
              Explore our blog, case studies, portfolio, and AI solutions to stay
              ahead in technology.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-mskp-navy shadow-mskp-soft border border-gray-100">
                <BookOpen size={16} className="text-mskp-orange" /> Blog
              </span>
              <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-mskp-navy shadow-mskp-soft border border-gray-100">
                <FileText size={16} className="text-mskp-orange" /> Case Studies
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl shadow-mskp-heavy border border-gray-100 overflow-hidden flex flex-col"
          >
            <div className="relative h-44 sm:h-52">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
                alt="Featured insight"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
              <span className="absolute top-4 left-4 bg-mskp-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                Featured
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h2 className="text-lg font-bold text-mskp-navy leading-snug">
                How Cloud Migration Reduces IT Costs by 40%
              </h2>
              <p className="text-mskp-text-light text-sm mt-2 flex-1">
                Latest insights on cloud strategy, AI adoption, and digital
                transformation for modern enterprises.
              </p>
              <Link
                href={routes.resources}
                className="inline-flex items-center gap-1 mt-4 text-mskp-orange font-semibold text-sm hover:gap-2 transition-all"
              >
                Read more <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
