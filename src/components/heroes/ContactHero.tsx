"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import PageBreadcrumb from "./PageBreadcrumb";

const contactCards = [
  {
    icon: Mail,
    title: "Email Us",
    detail: "info@mskptech.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 98765 43210",
    sub: "Mon–Sat, 9 AM – 6 PM",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "Noida, Uttar Pradesh",
    sub: "India",
  },
  {
    icon: Clock,
    title: "Response Time",
    detail: "Within 24 hrs",
    sub: "Business days",
  },
];

export default function ContactHero() {
  return (
    <section className="relative pt-28 pb-12 bg-gradient-to-b from-mskp-navy to-mskp-navy-light overflow-hidden">
      <div className="absolute inset-0 hero-aurora opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageBreadcrumb label="Contact" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Get In <span className="text-mskp-orange">Touch</span>
          </h1>
          <p className="text-white/70 text-lg mt-4 leading-relaxed">
            Have a project in mind? We&apos;d love to hear from you. Reach out
            and we&apos;ll respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-8">
          {contactCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 text-center hover:bg-white/15 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-mskp-orange/20 flex items-center justify-center mx-auto mb-3">
                <card.icon className="w-5 h-5 text-mskp-orange" />
              </div>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                {card.title}
              </p>
              <p className="text-white font-bold text-sm mt-1">{card.detail}</p>
              <p className="text-white/50 text-xs mt-1">{card.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
