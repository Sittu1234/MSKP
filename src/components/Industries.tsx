"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { industries, featuredIndustries, standardIndustries } from "@/data/industries";
import { routes } from "@/data/navigation";

function IndustryCard({ industry, large = false }: { industry: (typeof industries)[0]; large?: boolean }) {
  return (
    <Link href={routes.contact}>
    <motion.div whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(10,30,61,0.2)" }} className={`group relative block w-full h-full overflow-hidden rounded-2xl shadow-mskp-card border border-gray-100 ${large ? "min-h-[220px] sm:min-h-[260px]" : "min-h-[160px]"}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} opacity-90 group-hover:opacity-100 transition-opacity`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20"><industry.icon className="w-6 h-6 text-white" /></div>
      <div className="relative h-full flex flex-col justify-end p-5 sm:p-6">
        <h3 className={`font-extrabold text-white ${large ? "text-xl sm:text-2xl" : "text-base sm:text-lg"}`}>{industry.title}</h3>
        {large && <p className="text-white/75 text-sm mt-2 leading-relaxed max-w-sm">{industry.description}</p>}
        {large && <span className="inline-flex items-center gap-2 mt-4 text-white text-sm font-semibold border border-white/40 rounded-full px-4 py-1.5 w-fit group-hover:bg-white/10 transition-colors">Explore <ArrowRight size={14} /></span>}
      </div>
    </motion.div>
    </Link>
  );
}

export default function Industries({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="industries" className="py-24 bg-mskp-gray relative overflow-hidden">
      <motion.div className="absolute -left-32 bottom-0 w-80 h-80 bg-mskp-orange/5 rounded-full blur-3xl" animate={{ y: [0, -30, 0] }} transition={{ duration: 10, repeat: Infinity }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
        <MotionWrapper className="text-center mb-16">
          <span className="text-mskp-orange font-semibold tracking-widest text-sm uppercase">Sectors We Serve</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-mskp-navy mt-3">Our <span className="text-mskp-orange">Industries</span></h2>
          <p className="text-mskp-text-light mt-4 max-w-2xl mx-auto text-lg">Delivering tailored technology solutions across diverse industries to drive innovation and growth.</p>
        </MotionWrapper>
        )}
        <div className="grid sm:grid-cols-2 gap-6 mb-6">{featuredIndustries.map((industry, i) => (<MotionWrapper key={industry.title} delay={i * 0.1}><IndustryCard industry={industry} large /></MotionWrapper>))}</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{standardIndustries.slice(0, 3).map((industry, i) => (<MotionWrapper key={industry.title} delay={i * 0.1}><IndustryCard industry={industry} /></MotionWrapper>))}</div>
        <div className="grid sm:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">{standardIndustries.slice(3).map((industry, i) => (<MotionWrapper key={industry.title} delay={i * 0.1}><IndustryCard industry={industry} /></MotionWrapper>))}</div>
      </div>
    </section>
  );
}
