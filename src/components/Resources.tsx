"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import {
  resourceLinks,
  featuredArticles,
  testimonial,
} from "@/data/resources";
import { routes } from "@/data/navigation";

export default function Resources() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          <MotionWrapper className="lg:col-span-4">
            <h2 className="text-2xl font-extrabold text-mskp-navy mb-6">
              Resource <span className="text-mskp-orange">Categories</span>
            </h2>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    href={routes.contact}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-mskp-gray border border-gray-100 hover:border-mskp-orange/30 hover:shadow-mskp-soft transition-all group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-mskp-navy flex items-center justify-center shrink-0">
                      <link.icon className="w-5 h-5 text-mskp-orange" />
                    </div>
                    <span className="font-semibold text-mskp-navy group-hover:text-mskp-orange transition-colors">
                      {link.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </MotionWrapper>

          <MotionWrapper delay={0.15} className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-mskp-navy mb-6">
              Featured <span className="text-mskp-orange">Articles</span>
            </h2>
            <div className="space-y-4">
              {featuredArticles.map((article) => (
                <Link key={article.title} href={routes.contact}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-mskp-soft hover:shadow-mskp-medium transition-all group"
                  >
                    <div
                      className={`w-20 h-16 rounded-xl bg-gradient-to-br ${article.gradient} shrink-0`}
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-mskp-navy group-hover:text-mskp-orange transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 mt-2 text-mskp-orange text-xs font-semibold">
                        Read more <ArrowRight size={12} />
                      </span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.25} className="lg:col-span-3">
            <div className="bg-mskp-gray rounded-2xl p-6 border border-gray-100 h-full flex flex-col">
              <h2 className="text-lg font-extrabold text-mskp-navy mb-4">
                Client Story
              </h2>
              <p className="text-mskp-text text-sm leading-relaxed italic flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-gray-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mskp-navy to-mskp-orange flex items-center justify-center text-white text-xs font-bold">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-bold text-mskp-navy text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-mskp-text-light text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
