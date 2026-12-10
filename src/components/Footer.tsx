"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Logo from "./Logo";
import { footerLinks } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-mskp-navy-dark text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-mskp-orange via-mskp-orange-light to-mskp-orange" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-2">
            <Logo size="md" variant="light" />
            <p className="text-white/60 mt-4 max-w-md text-sm leading-relaxed">
              MSKP Technologies - Innovate, Develop, Deliver. Building
              innovative web, mobile, cloud and AI solutions for a better
              tomorrow.
            </p>
            <p className="text-mskp-orange font-semibold text-xs tracking-[0.2em] uppercase mt-4">
              Innovate - Develop - Deliver
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href + link.label}>
                  <motion.div whileHover={{ x: 5 }}>
                    <Link
                      href={link.href}
                      className="text-white/60 text-sm hover:text-mskp-orange transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>info@mskptechnology.com</li>
              <li>www.mskptechnology.com</li>
              <li>Noida, Uttar Pradesh, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            (c) {new Date().getFullYear()} MSKP Technologies. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-mskp-orange transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-mskp-orange transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
