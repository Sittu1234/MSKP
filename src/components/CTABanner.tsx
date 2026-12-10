"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "./MotionWrapper";
import { routes } from "@/data/navigation";

export default function CTABanner() {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-mskp-navy via-mskp-navy-light to-mskp-navy shadow-mskp-heavy">
            <div className="absolute top-0 right-0 w-72 h-72 bg-mskp-orange/15 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl" />

            <div className="relative grid lg:grid-cols-2 items-center gap-8 p-8 sm:p-12 lg:p-14">
              <div className="text-center lg:text-left z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white leading-tight">
                  Your Technology Partner for Growth
                </h2>
                <p className="text-white/75 mt-4 text-base sm:text-lg max-w-lg leading-relaxed">
                  We build modern digital experiences designed to help businesses
                  move faster, work smarter, and scale confidently.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-8"
                >
                  <Link
                    href={routes.contact}
                    className="inline-flex items-center gap-2 bg-mskp-orange text-white px-8 py-4 rounded-full font-bold text-base shadow-mskp-orange"
                  >
                    Let&apos;s Connect
                  </Link>
                </motion.div>
              </div>

              <div className="relative flex justify-center lg:justify-end">
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80"
                >
                  <div className="absolute inset-0 rounded-full bg-mskp-orange/20 scale-110" />
                  <div className="absolute inset-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                      alt="Professional business team meeting"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 256px, 320px"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
