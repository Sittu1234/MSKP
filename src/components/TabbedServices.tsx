"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { tabbedServices } from "@/data/homeSections";
import { routes } from "@/data/navigation";

export default function TabbedServices() {
  const [activeId, setActiveId] = useState(tabbedServices[0].id);
  const active = tabbedServices.find((s) => s.id === activeId) ?? tabbedServices[0];

  return (
    <section className="py-20 sm:py-28 bg-mskp-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="text-center mb-14">
          <span className="text-mskp-orange font-semibold tracking-widest text-sm uppercase">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mskp-navy mt-3">
            End-to-End <span className="text-mskp-orange">IT Services</span>
          </h2>
        </MotionWrapper>

        <MotionWrapper delay={0.1}>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-mskp-heavy overflow-hidden flex flex-col lg:flex-row min-h-[480px]">
            {/* Left tabs */}
            <div className="lg:w-[280px] xl:w-[320px] shrink-0 border-b lg:border-b-0 lg:border-r border-gray-100 p-3 lg:p-4 space-y-1 overflow-y-auto max-h-[320px] lg:max-h-none">
              {tabbedServices.map((service) => {
                const isActive = service.id === activeId;
                const Icon = service.icon;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-mskp-orange text-white shadow-mskp-orange"
                        : "text-mskp-text hover:bg-mskp-gray/80"
                    }`}
                  >
                    <Icon
                      size={20}
                      className={isActive ? "text-white" : "text-mskp-text-light"}
                    />
                    <span className="font-semibold text-sm leading-tight">
                      {service.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right content */}
            <div className="flex-1 p-6 sm:p-8 lg:p-10 relative">
              <Link
                href={routes.services}
                className="absolute top-6 right-6 sm:top-8 sm:right-8 w-11 h-11 rounded-full border-2 border-mskp-navy/20 flex items-center justify-center text-mskp-navy hover:bg-mskp-navy hover:text-white hover:border-mskp-navy transition-all"
                aria-label="View all services"
              >
                <ArrowRight size={20} />
              </Link>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="pr-14"
                >
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-mskp-navy mb-4">
                    {active.title}
                  </h3>
                  <p className="text-mskp-text-light text-base leading-relaxed max-w-2xl">
                    {active.description}
                  </p>

                  <div className="mt-8 bg-mskp-gray rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap gap-2.5">
                      {active.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-4 py-2 rounded-full bg-white border border-gray-200 text-mskp-navy text-sm font-medium shadow-sm hover:border-mskp-orange hover:text-mskp-orange transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
