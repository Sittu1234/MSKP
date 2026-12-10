"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { serviceCategories } from "@/data/services";
import {
  industries,
  featuredIndustries,
  standardIndustries,
} from "@/data/industries";
import {
  resourceLinks,
  featuredArticles,
  testimonial,
} from "@/data/resources";
import { careerLinks, careerHighlights } from "@/data/career";
import { navLinks, routes } from "@/data/navigation";

type OpenMenu = "services" | "industries" | "resources" | "career" | null;

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === routes.home;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [mobileCareerOpen, setMobileCareerOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const showSolid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const linkClass = showSolid
    ? "text-mskp-navy hover:bg-mskp-orange/10 hover:text-mskp-orange"
    : "text-white/90 hover:bg-white/10 hover:text-mskp-orange";

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileIndustriesOpen(false);
    setMobileResourcesOpen(false);
    setMobileCareerOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showSolid
          ? "bg-white/95 backdrop-blur-md shadow-mskp-medium py-2"
          : "bg-transparent py-4"
      }`}
    >
      <nav
        ref={navRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between"
      >
        <Link href={routes.home}>
          <Logo size="sm" variant={showSolid ? "default" : "light"} />
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.slice(0, 2).map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Link
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-mskp-soft ${linkClass} ${
                  pathname === link.href ? "text-mskp-orange" : ""
                }`}
              >
                {link.label}
              </Link>
            </motion.li>
          ))}

          {/* Services */}
          <motion.li
            className="relative"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              href={routes.services}
              onClick={() => setOpenMenu(null)}
              className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-mskp-soft ${linkClass} ${
                pathname === routes.services ? "text-mskp-orange" : ""
              }`}
            >
              Services
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${openMenu === "services" ? "rotate-180" : ""}`}
              />
            </Link>
            <AnimatePresence>
              {openMenu === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[720px] bg-white rounded-2xl shadow-mskp-heavy border border-gray-100 p-6"
                >
                  <div className="grid grid-cols-3 gap-6">
                    {serviceCategories.map((category) => (
                      <div key={category.title}>
                        <h4 className="text-xs font-bold text-mskp-orange uppercase tracking-wider mb-3 pb-2 border-b border-gray-100">
                          {category.title}
                        </h4>
                        <ul className="space-y-1">
                          {category.items.map((item) => (
                            <li key={item.title}>
                              <Link
                                href={routes.services}
                                onClick={() => setOpenMenu(null)}
                                className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm text-mskp-navy hover:bg-mskp-orange/10 hover:text-mskp-orange transition-all group"
                              >
                                <div
                                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                                >
                                  <item.icon className="w-4 h-4 text-white" />
                                </div>
                                <span className="font-medium leading-tight">
                                  {item.title}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>

          {/* Industries */}
          <motion.li
            className="relative"
            onMouseEnter={() => setOpenMenu("industries")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              href={routes.industries}
              className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-mskp-soft ${linkClass} ${
                pathname === routes.industries ? "text-mskp-orange" : ""
              }`}
            >
              Industries
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${openMenu === "industries" ? "rotate-180" : ""}`}
              />
            </Link>
            <AnimatePresence>
              {openMenu === "industries" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[680px] bg-white rounded-2xl shadow-mskp-heavy border border-gray-100 p-5"
                >
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {featuredIndustries.map((industry) => {
                      const Icon = industry.icon;
                      return (
                        <Link
                          key={industry.title}
                          href={routes.industries}
                          onClick={() => setOpenMenu(null)}
                          className="group relative overflow-hidden rounded-xl min-h-[130px] block"
                        >
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${industry.gradient}`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <div className="relative p-4 h-full flex flex-col justify-end">
                            <h4 className="text-white font-bold text-sm">
                              {industry.title}
                            </h4>
                            <p className="text-white/70 text-xs mt-1 line-clamp-2">
                              {industry.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    {standardIndustries.slice(0, 3).map((industry) => {
                      const Icon = industry.icon;
                      return (
                        <Link
                          key={industry.title}
                          href={routes.industries}
                          onClick={() => setOpenMenu(null)}
                          className="group relative overflow-hidden rounded-xl min-h-[80px] block"
                        >
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${industry.gradient}`}
                          />
                          <div className="absolute inset-0 bg-black/30" />
                          <div className="absolute top-2 right-2 w-7 h-7 rounded-md bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                            <Icon className="w-3.5 h-3.5 text-white" />
                          </div>
                          <div className="relative p-3 h-full flex items-end">
                            <span className="text-white font-semibold text-xs">
                              {industry.title}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {standardIndustries.slice(3).map((industry) => {
                      const Icon = industry.icon;
                      return (
                        <Link
                          key={industry.title}
                          href={routes.industries}
                          onClick={() => setOpenMenu(null)}
                          className="group relative overflow-hidden rounded-xl min-h-[80px] block"
                        >
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${industry.gradient}`}
                          />
                          <div className="absolute inset-0 bg-black/30" />
                          <div className="absolute top-2 right-2 w-7 h-7 rounded-md bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                            <Icon className="w-3.5 h-3.5 text-white" />
                          </div>
                          <div className="relative p-3 h-full flex items-end">
                            <span className="text-white font-semibold text-xs">
                              {industry.title}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>

          {/* Resources */}
          <motion.li
            className="relative"
            onMouseEnter={() => setOpenMenu("resources")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              href={routes.resources}
              className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-mskp-soft ${linkClass} ${
                pathname === routes.resources ? "text-mskp-orange" : ""
              }`}
            >
              Resources
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${openMenu === "resources" ? "rotate-180" : ""}`}
              />
            </Link>
            <AnimatePresence>
              {openMenu === "resources" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-3 w-[720px] bg-white rounded-2xl shadow-mskp-heavy border border-gray-100 p-5"
                >
                  <div className="grid grid-cols-12 gap-5">
                    <div className="col-span-3 border-r border-gray-100 pr-4">
                      <ul className="space-y-1">
                        {resourceLinks.map((link) => (
                          <li key={link.title}>
                            <Link
                              href={routes.resources}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-mskp-navy hover:bg-mskp-orange/10 hover:text-mskp-orange transition-all group"
                            >
                              <link.icon
                                size={16}
                                className="text-mskp-orange shrink-0"
                              />
                              {link.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-5 border-r border-gray-100 pr-4">
                      <p className="text-xs font-bold text-mskp-orange uppercase tracking-wider mb-3">
                        Featured
                      </p>
                      <ul className="space-y-3">
                        {featuredArticles.map((article) => (
                          <li key={article.title}>
                            <Link
                              href={routes.resources}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-3 group"
                            >
                              <div
                                className={`w-16 h-12 rounded-lg bg-gradient-to-br ${article.gradient} shrink-0`}
                              />
                              <span className="text-sm font-semibold text-mskp-navy group-hover:text-mskp-orange transition-colors">
                                {article.title}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-4">
                      <div className="bg-mskp-gray/80 rounded-xl p-4 h-full flex flex-col">
                        <p className="text-sm text-mskp-text leading-relaxed italic flex-1">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mskp-navy to-mskp-orange flex items-center justify-center text-white text-xs font-bold">
                            {testimonial.initials}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-mskp-navy">
                              {testimonial.name}
                            </p>
                            <p className="text-xs text-mskp-text-light">
                              {testimonial.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>

          {/* Career */}
          <motion.li
            className="relative"
            onMouseEnter={() => setOpenMenu("career")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              href={routes.career}
              className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-mskp-soft ${linkClass} ${
                pathname === routes.career ? "text-mskp-orange" : ""
              }`}
            >
              Career
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${openMenu === "career" ? "rotate-180" : ""}`}
              />
            </Link>
            <AnimatePresence>
              {openMenu === "career" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-3 w-[640px] bg-white rounded-2xl shadow-mskp-heavy border border-gray-100 p-5"
                >
                  <div className="grid grid-cols-2 gap-5">
                    <ul className="space-y-1">
                      {careerLinks.map((link) => (
                        <li key={link.title}>
                          <Link
                            href={routes.career}
                            onClick={() => setOpenMenu(null)}
                            className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-mskp-orange/10 transition-all group"
                          >
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-mskp-navy to-mskp-orange flex items-center justify-center shrink-0">
                              <link.icon className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-mskp-navy group-hover:text-mskp-orange transition-colors">
                                {link.title}
                              </p>
                              <p className="text-xs text-mskp-text-light leading-snug">
                                {link.description}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="rounded-xl bg-gradient-to-br from-mskp-navy to-mskp-navy-light p-5 flex flex-col justify-between">
                      <div>
                        <p className="text-mskp-orange text-xs font-bold uppercase tracking-wider">
                          Join Our Team
                        </p>
                        <h4 className="text-white font-extrabold text-lg mt-1">
                          Build the future with MSKP
                        </h4>
                      </div>
                      <ul className="space-y-2 mt-4">
                        {careerHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-white/80 text-xs"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-mskp-orange" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={routes.contact}
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-2 mt-4 bg-mskp-orange text-white text-xs font-semibold px-4 py-2 rounded-full w-fit"
                      >
                        View Openings <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>

          {navLinks.slice(2).map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + 0.1 * i }}
            >
              <Link
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-mskp-soft ${linkClass} ${
                  pathname === link.href ? "text-mskp-orange" : ""
                }`}
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
          <Link
            href={routes.contact}
            className="hidden lg:inline-flex items-center gap-2 bg-mskp-orange text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-mskp-orange hover:bg-mskp-orange-light transition-colors"
          >
            Contact Us
          </Link>
        </motion.div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg ${showSolid ? "text-mskp-navy" : "text-white"}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white shadow-mskp-heavy border-t border-gray-100 max-h-[80vh] overflow-y-auto"
          >
            <ul className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMobile}
                    className="block px-4 py-3 rounded-xl text-mskp-navy font-medium hover:bg-mskp-orange/10 hover:text-mskp-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {[
                { label: "Services", href: routes.services, open: mobileServicesOpen, setOpen: setMobileServicesOpen, items: serviceCategories.flatMap((c) => c.items) },
                { label: "Industries", href: routes.industries, open: mobileIndustriesOpen, setOpen: setMobileIndustriesOpen, items: industries },
                { label: "Resources", href: routes.resources, open: mobileResourcesOpen, setOpen: setMobileResourcesOpen, items: resourceLinks },
                { label: "Career", href: routes.career, open: mobileCareerOpen, setOpen: setMobileCareerOpen, items: careerLinks },
              ].map((group) => (
                <li key={group.label}>
                  <div className="flex items-center">
                    <Link
                      href={group.href}
                      onClick={closeMobile}
                      className="flex-1 px-4 py-3 rounded-xl text-mskp-navy font-medium hover:bg-mskp-orange/10 hover:text-mskp-orange"
                    >
                      {group.label}
                    </Link>
                    <button
                      onClick={() => group.setOpen(!group.open)}
                      className="p-3 text-mskp-navy"
                      aria-label={`Expand ${group.label}`}
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${group.open ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                  {group.open && (
                    <div className="pl-4 pb-2 space-y-1">
                      {group.items.map((item) => (
                        <Link
                          key={item.title}
                          href={group.href}
                          onClick={closeMobile}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-mskp-navy hover:text-mskp-orange"
                        >
                          <item.icon
                            size={16}
                            className="text-mskp-orange shrink-0"
                          />
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href={routes.contact}
                  onClick={closeMobile}
                  className="block text-center mt-2 bg-mskp-orange text-white px-6 py-3 rounded-full font-semibold shadow-mskp-orange"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
