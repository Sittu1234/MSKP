"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const codeLines = [
  { text: "const mskp = new Technologies({", indent: 0 },
  { text: "team: 'expert engineers',", indent: 1 },
  { text: "stack: ['Next.js', 'Node', 'Cloud'],", indent: 1 },
  { text: "focus: 'scalable solutions',", indent: 1 },
  { text: "delivery: 'on time, every time',", indent: 1 },
  { text: "});", indent: 0 },
  { text: "mskp.build(yourIdea); // 🚀", indent: 0 },
];

function highlight(line: string) {
  return line
    .replace(
      /(const|new|return)/g,
      '<span class="text-purple-400">$1</span>'
    )
    .replace(/('[^']*')/g, '<span class="text-green-400">$1</span>')
    .replace(/(\/\/.*$)/g, '<span class="text-gray-500">$1</span>')
    .replace(
      /\b(mskp|Technologies|build|team|stack|focus|delivery|yourIdea)\b/g,
      '<span class="text-mskp-orange">$1</span>'
    );
}

export default function CodeTerminal() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= codeLines.length) {
      const reset = setTimeout(() => setVisibleLines(0), 3500);
      return () => clearTimeout(reset);
    }
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), 550);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  return (
    <div className="rounded-2xl overflow-hidden shadow-mskp-heavy border border-white/10 bg-[#0d1526] w-full max-w-md">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0a1120] border-b border-white/5">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-white/40 text-xs font-mono">
          mskp-technologies.ts
        </span>
      </div>

      {/* Code body */}
      <div className="p-5 font-mono text-[13px] sm:text-sm leading-relaxed min-h-[220px]">
        {codeLines.slice(0, visibleLines).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex"
          >
            <span className="text-white/20 w-6 select-none shrink-0">
              {i + 1}
            </span>
            <span
              className="text-white/80"
              style={{ paddingLeft: `${line.indent * 1.25}rem` }}
              dangerouslySetInnerHTML={{ __html: highlight(line.text) }}
            />
          </motion.div>
        ))}
        {visibleLines < codeLines.length && (
          <span className="inline-block w-2 h-4 bg-mskp-orange animate-pulse ml-6" />
        )}
      </div>
    </div>
  );
}
