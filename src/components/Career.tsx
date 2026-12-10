"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { careerLinks, careerHighlights } from "@/data/career";
import { routes } from "@/data/navigation";

export default function Career() {
  return (
    <section className="py-24 bg-mskp-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10">
          <MotionWrapper>
            <h2 className="text-2xl font-extrabold text-mskp-navy mb-6">
              Why Join <span className="text-mskp-orange">MSKP?</span>
            </h2>
            <div className="bg-gradient-to-br from-mskp-navy to-mskp-navy-light rounded-2xl p-8 text-white shadow-mskp-heavy">
              <p className="text-mskp-orange text-xs font-bold uppercase tracking-wider">
                Life @ MSKP
              </p>
              <h3 className="text-2xl font-extrabold mt-2">
                Build the future with us
              </h3>
              <ul className="space-y-3 mt-6">
                {careerHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-white/80 text-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-mskp-orange shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={routes.contact}
                className="inline-flex items-center gap-2 mt-8 bg-mskp-orange text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-mskp-orange-light transition-colors"
              >
                Apply Now <ArrowRight size={16} />
              </Link>
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.15}>
            <h2 className="text-2xl font-extrabold text-mskp-navy mb-6">
              Career <span className="text-mskp-orange">Opportunities</span>
            </h2>
            <div className="space-y-4">
              {careerLinks.map((link) => (
                <Link key={link.title} href={routes.contact}>
                  <motion.div
                    whileHover={{ x: 6, boxShadow: "0 12px 40px rgba(10,30,61,0.1)" }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-mskp-soft group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mskp-navy to-mskp-orange flex items-center justify-center shrink-0">
                      <link.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-mskp-navy group-hover:text-mskp-orange transition-colors">
                        {link.title}
                      </h3>
                      <p className="text-mskp-text-light text-sm mt-1 leading-relaxed">
                        {link.description}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
