"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "light";
}

export default function Logo({ size = "md", variant = "default" }: LogoProps) {
  const sizes = {
    sm: { width: 150, height: 48, padding: "px-2.5 py-1" },
    md: { width: 190, height: 58, padding: "px-3 py-1.5" },
    lg: { width: 260, height: 78, padding: "px-4 py-2" },
  };

  const { width, height, padding } = sizes[size];

  const image = (
    <Image
      src="/mskp-logo-transparent.png"
      alt="MSKP Technologies"
      width={width}
      height={height}
      className="object-contain"
      style={{ width, height }}
      priority
    />
  );

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`inline-flex items-center shrink-0 ${
        variant === "light"
          ? `bg-white rounded-xl shadow-mskp-soft ${padding}`
          : ""
      }`}
    >
      {image}
    </motion.div>
  );
}
