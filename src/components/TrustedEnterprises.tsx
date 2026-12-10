"use client";

import { motion } from "framer-motion";
import MotionWrapper from "./MotionWrapper";
import { trustedClients } from "@/data/homeSections";

export default function TrustedEnterprises() {
  const items = [...trustedClients, ...trustedClients];

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-48 h-48 bg-mskp-orange/5 rounded-full blur-3xl" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-56 h-56 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <MotionWrapper>
          <div className="bg-white rounded-3xl shadow-mskp-heavy border border-gray-100 py-10 sm:py-12 overflow-hidden">
            <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-mskp-navy mb-8 px-4">
              Trusted by Global Enterprises
            </h2>

            <div className="relative [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
              <motion.div
                className="flex gap-8 sm:gap-12 w-max items-center"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                {items.map((client, i) => (
                  <span
                    key={i}
                    className="flex items-center justify-center whitespace-nowrap px-6 py-3 rounded-xl border border-gray-100 bg-mskp-gray/40 text-mskp-navy font-bold text-lg sm:text-xl tracking-tight opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {client}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
