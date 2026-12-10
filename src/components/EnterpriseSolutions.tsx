"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MotionWrapper from "./MotionWrapper";
import { enterpriseSolutions } from "@/data/homeSections";

export default function EnterpriseSolutions() {
  const [activeId, setActiveId] = useState(enterpriseSolutions[0].id);
  const active =
    enterpriseSolutions.find((s) => s.id === activeId) ?? enterpriseSolutions[0];
  const ActiveIcon = active.icon;

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mskp-navy">
            Future-Ready Enterprise Business Solution
          </h2>
          <p className="text-mskp-text-light text-base sm:text-lg mt-4 leading-relaxed">
            We design and develop enterprise-grade software that streamlines
            operations, boosts productivity, and drives measurable growth across
            your organization.
          </p>
        </MotionWrapper>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left accordion list */}
          <MotionWrapper direction="left" className="space-y-0">
            <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-mskp-card divide-y divide-gray-100 max-h-[520px] overflow-y-auto custom-scrollbar">
              {enterpriseSolutions.map((solution) => {
                const isActive = solution.id === activeId;
                const Icon = solution.icon;
                return (
                  <button
                    key={solution.id}
                    type="button"
                    onClick={() => setActiveId(solution.id)}
                    className={`w-full text-left px-5 sm:px-6 py-5 transition-all duration-300 cursor-pointer ${
                      isActive ? "bg-mskp-gray/60" : "bg-white hover:bg-mskp-gray/30"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <Icon
                        size={22}
                        className={`shrink-0 mt-0.5 ${
                          isActive ? "text-mskp-orange" : "text-gray-300"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <h3
                          className={`font-bold text-base sm:text-lg transition-colors ${
                            isActive ? "text-mskp-orange" : "text-gray-400"
                          }`}
                        >
                          {solution.title}
                        </h3>
                        <AnimatePresence>
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="text-mskp-navy text-sm sm:text-base leading-relaxed mt-2 overflow-hidden"
                            >
                              {solution.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </MotionWrapper>

          {/* Right dynamic visual */}
          <MotionWrapper direction="right" delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.45 }}
                className={`relative rounded-3xl overflow-hidden min-h-[360px] sm:min-h-[420px] bg-gradient-to-br ${active.gradient} shadow-mskp-heavy`}
              >
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-white/30 blur-2xl" />
                  <div className="absolute bottom-10 left-10 w-56 h-56 rounded-full bg-black/20 blur-3xl" />
                </div>

                <div className="relative h-full flex flex-col items-center justify-center p-10 text-center text-white">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6"
                  >
                    <ActiveIcon size={40} />
                  </motion.div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
                    {active.title}
                  </h3>
                  <p className="text-white/80 text-sm sm:text-base max-w-sm leading-relaxed">
                    {active.description}
                  </p>

                  {/* Decorative chart bars */}
                  <div className="flex items-end gap-2 mt-10">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: h }}
                        transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
                        className="w-3 sm:w-4 rounded-t bg-white/40"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
