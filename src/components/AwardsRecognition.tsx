"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award as AwardIcon } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { awards } from "@/data/homeSections";

const SLIDE_INTERVAL = 4000;

function AwardBadge({
  title,
  platform,
  year,
  color,
}: {
  title: string;
  platform: string;
  year: string;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center p-6 sm:p-8 min-w-[200px] sm:min-w-[220px]">
      <div
        className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br ${color} flex flex-col items-center justify-center shadow-mskp-medium award-badge`}
      >
        <AwardIcon className="w-8 h-8 text-white/90 mb-1" />
        <span className="text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider text-center px-2">
          {platform}
        </span>
        <span className="absolute -bottom-2 bg-white text-mskp-navy text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
          {year}
        </span>
      </div>
      <p className="text-mskp-navy text-sm font-semibold text-center mt-5 leading-snug max-w-[180px]">
        {title}
      </p>
    </div>
  );
}

export default function AwardsRecognition() {
  const [activePage, setActivePage] = useState(0);
  const [perPage, setPerPage] = useState(4);
  const totalPages = Math.ceil(awards.length / perPage);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerPage(1);
      else if (window.innerWidth < 1024) setPerPage(2);
      else setPerPage(4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (activePage >= totalPages) setActivePage(0);
  }, [totalPages, activePage]);

  const nextPage = useCallback(() => {
    setActivePage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    const timer = setInterval(nextPage, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [nextPage]);

  const visibleAwards = awards.slice(
    activePage * perPage,
    activePage * perPage + perPage
  );

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="absolute left-0 top-0 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-0 w-72 h-72 bg-blue-400/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <MotionWrapper className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mskp-navy">
            Our <span className="text-mskp-orange">Awards</span> & Recognition
          </h2>
          <p className="text-mskp-text-light text-base mt-3">
            Leading Software Development Company{" "}
            <span className="text-mskp-orange font-semibold">Since 2020</span>
          </p>
        </MotionWrapper>

        <MotionWrapper delay={0.1}>
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="flex justify-center gap-4 sm:gap-6"
              >
                {visibleAwards.map((award) => (
                  <div
                    key={award.id}
                    className="bg-white rounded-2xl border border-gray-100 shadow-mskp-card flex-1 max-w-[240px]"
                  >
                    <AwardBadge
                      title={award.title}
                      platform={award.platform}
                      year={award.year}
                      color={award.color}
                    />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2.5 mt-10">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActivePage(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activePage
                    ? "bg-mskp-orange scale-110"
                    : "border-2 border-mskp-orange/40 bg-transparent hover:border-mskp-orange"
                }`}
              />
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
