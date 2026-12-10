"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "./MotionWrapper";
import {
  whyChooseFeatures,
  customerCentricFeature,
} from "@/data/homeSections";

export default function WhyChooseUs() {
  const CentricIcon = customerCentricFeature.icon;

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mskp-navy">
            Why Enterprises{" "}
            <span className="text-mskp-orange">Choose MSKP</span> for Custom
            Software Development
          </h2>
          <p className="text-mskp-text-light text-base sm:text-lg mt-4 leading-relaxed">
            We combine deep technical expertise with a client-first mindset to
            deliver software solutions that drive real business impact.
          </p>
        </MotionWrapper>

        <div className="grid lg:grid-cols-2 gap-6">
          <MotionWrapper direction="left">
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-mskp-gray/60 rounded-2xl overflow-hidden border border-gray-100 shadow-mskp-card h-full"
            >
              <div className="relative h-52 sm:h-64">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80"
                  alt="Corporate team collaboration"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-mskp-orange to-amber-500 flex items-center justify-center mb-4">
                  <CentricIcon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-mskp-navy mb-2">
                  {customerCentricFeature.title}
                </h3>
                <p className="text-mskp-text-light text-sm sm:text-base leading-relaxed">
                  {customerCentricFeature.description}
                </p>
              </div>
            </motion.div>
          </MotionWrapper>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {whyChooseFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <MotionWrapper key={feature.title} delay={i * 0.1} direction="right">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-mskp-gray/60 rounded-2xl p-6 border border-gray-100 shadow-mskp-card h-full"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-mskp-navy mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-mskp-text-light text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                </MotionWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
