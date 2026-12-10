"use client";

import MotionWrapper from "./MotionWrapper";

interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
}

export default function SectionHeader({
  number,
  label,
  title,
  highlight,
  description,
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <MotionWrapper
      className={`mb-14 ${isCenter ? "text-center" : "text-left"}`}
    >
      <div
        className={`flex items-center gap-3 mb-4 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="text-mskp-orange font-mono text-sm font-bold">
          {number}
        </span>
        <span className="h-px w-8 bg-mskp-orange/40" />
        <span className="text-mskp-orange font-semibold tracking-[0.2em] text-xs uppercase">
          {label}
        </span>
      </div>
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight ${
          dark ? "text-white" : "text-mskp-navy"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span className="text-mskp-orange">{highlight}</span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            dark ? "text-white/70" : "text-mskp-text-light"
          } ${isCenter ? "max-w-2xl mx-auto" : "max-w-xl"}`}
        >
          {description}
        </p>
      )}
    </MotionWrapper>
  );
}
