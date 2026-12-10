"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { routes } from "@/data/navigation";

export default function PageBreadcrumb({
  label,
  dark = true,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-2 text-sm mb-6 ${
        dark ? "text-white/50" : "text-mskp-text-light"
      }`}
    >
      <Link
        href={routes.home}
        className="hover:text-mskp-orange transition-colors"
      >
        Home
      </Link>
      <ChevronRight size={14} />
      <span className="text-mskp-orange">{label}</span>
    </motion.nav>
  );
}
