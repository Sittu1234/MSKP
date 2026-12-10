"use client";

import { motion } from "framer-motion";

const techs = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Python",
  "AWS",
  "Docker",
  "Kubernetes",
  "MongoDB",
  "PostgreSQL",
  "Flutter",
  "GraphQL",
];

export default function TechMarquee() {
  const items = [...techs, ...techs];

  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {items.map((tech, i) => (
          <span
            key={i}
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white/70 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-mskp-orange" />
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
