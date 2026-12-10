"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MotionWrapper, { StaggerContainer, StaggerItem } from "./MotionWrapper";
import { serviceCategories } from "@/data/services";
import { routes } from "@/data/navigation";

export default function Services({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <motion.div className="absolute -right-32 top-20 w-96 h-96 bg-mskp-orange/5 rounded-full blur-3xl" animate={{ x: [0, -20, 0] }} transition={{ duration: 10, repeat: Infinity }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
        <MotionWrapper className="text-center mb-16">
          <span className="text-mskp-orange font-semibold tracking-widest text-sm uppercase">What We Do</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-mskp-navy mt-3">Our <span className="text-mskp-orange">Services</span></h2>
          <p className="text-mskp-text-light mt-4 max-w-2xl mx-auto text-lg">
            Comprehensive cloud, software, and digital solutions to power your business growth and innovation.
          </p>
        </MotionWrapper>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {serviceCategories.map((category, catIndex) => (
            <MotionWrapper key={category.title} delay={catIndex * 0.15}>
              <div className="bg-mskp-gray/60 rounded-3xl p-6 sm:p-8 shadow-mskp-card border border-gray-100 h-full">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                  <div className="w-1.5 h-8 bg-mskp-orange rounded-full" />
                  <h3 className="text-lg sm:text-xl font-extrabold text-mskp-navy">{category.title}</h3>
                </div>
                <StaggerContainer className="space-y-2">
                  {category.items.map((service) => (
                    <StaggerItem key={service.title}>
                      <Link href={routes.contact}>
                      <motion.div whileHover={{ x: 6, boxShadow: "0 8px 30px rgba(10,30,61,0.1)" }} className="group flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5 shadow-mskp-soft border border-gray-100 transition-all">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-mskp-soft shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <service.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm sm:text-base font-semibold text-mskp-navy group-hover:text-mskp-orange transition-colors leading-snug">{service.title}</span>
                      </motion.div>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
