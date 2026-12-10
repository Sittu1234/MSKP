"use client";

import { motion } from "framer-motion";
import MotionWrapper from "./MotionWrapper";
import TypingText from "./TypingText";
import CodeTerminal from "./CodeTerminal";
import TechMarquee from "./TechMarquee";

const particles = [
  { left: "8%", size: 6, rise: 420, duration: 9, delay: 0 },
  { left: "18%", size: 4, rise: 360, duration: 11, delay: 1.5 },
  { left: "27%", size: 8, rise: 480, duration: 13, delay: 0.8 },
  { left: "38%", size: 5, rise: 400, duration: 10, delay: 2.2 },
  { left: "52%", size: 3, rise: 340, duration: 8, delay: 1 },
  { left: "63%", size: 7, rise: 460, duration: 12, delay: 3 },
  { left: "72%", size: 4, rise: 380, duration: 10, delay: 0.5 },
  { left: "83%", size: 6, rise: 440, duration: 14, delay: 2.6 },
  { left: "92%", size: 5, rise: 400, duration: 11, delay: 1.8 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-hero overflow-hidden flex items-center pb-20"
    >
      {/* Animated grid mesh */}
      <div className="absolute inset-0 hero-grid" />

      {/* Aurora glow layer */}
      <div className="absolute inset-0 hero-aurora" />

      {/* Diagonal moving light beam */}
      <div className="absolute inset-0 hero-beam pointer-events-none" />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-mskp-orange/60"
          style={{
            left: p.left,
            bottom: "-10px",
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -p.rise],
            opacity: [0, 1, 0.6, 0],
            scale: [1, 0.4],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}

      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-mskp-orange/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative max-w-6xl mx-auto px-5 pt-28 pb-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6">
            <MotionWrapper direction="left" delay={0.2}>
              <p className="text-mskp-orange font-semibold tracking-[0.25em] text-sm uppercase">
                Innovate • Develop • Deliver
              </p>
            </MotionWrapper>

            <MotionWrapper direction="left" delay={0.35}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                BUILD THE FUTURE{" "}
                <span className="text-mskp-orange">WITH US</span>
              </h1>
            </MotionWrapper>

            <MotionWrapper direction="left" delay={0.45}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-lg sm:text-xl lg:text-2xl font-bold text-white/90 min-h-[2.5rem]">
                <span className="text-white/50 font-mono">&lt;</span>
                <TypingText
                  words={[
                    "Gen AI Solutions",
                    "Cloud Engineering",
                    "Software Development",
                    "Mobile Applications",
                    "Digital Transformation",
                  ]}
                  className="text-mskp-orange"
                />
                <span className="text-white/50 font-mono">/&gt;</span>
              </div>
            </MotionWrapper>

            <MotionWrapper direction="left" delay={0.5}>
              <p className="text-lg text-white/80 max-w-xl leading-relaxed">
                MSKP Technologies empowers businesses with smart software, cloud,
                AI, and digital solutions — engineered to scale, secure, and
                accelerate your growth.
              </p>
            </MotionWrapper>

            <MotionWrapper direction="up" delay={0.65}>
              <div className="flex flex-wrap gap-4 pt-4">
                <motion.a
                  href="/services"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 12px 40px rgba(247,143,30,0.5)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-mskp-orange text-white px-8 py-3.5 rounded-full font-bold shadow-mskp-orange text-sm sm:text-base"
                >
                  Explore Solutions
                </motion.a>
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/10 transition-all text-sm sm:text-base"
                >
                  Get In Touch
                </motion.a>
              </div>
            </MotionWrapper>
          </div>

          <MotionWrapper direction="right" delay={0.4}>
            <div className="relative flex flex-col items-center">
              {/* Floating status badge */}
              <motion.div
                className="absolute -top-4 -right-2 z-10 flex items-center gap-2 rounded-full bg-green-500/90 px-4 py-1.5 text-xs font-semibold text-white shadow-mskp-medium"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Available for projects
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-full flex justify-center"
              >
                <CodeTerminal />
              </motion.div>

              {/* Floating uptime badge */}
              <motion.div
                className="absolute -bottom-5 -left-3 z-10 flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 shadow-mskp-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
              >
                <span className="text-mskp-orange text-lg font-extrabold">
                  99.9%
                </span>
                <span className="text-white/60 text-[11px] leading-tight">
                  Uptime
                  <br />
                  Guaranteed
                </span>
              </motion.div>
            </div>
          </MotionWrapper>
        </div>

        {/* Tech stack marquee */}
        <MotionWrapper direction="up" delay={0.7} className="mt-16">
          <p className="text-center text-white/40 text-xs uppercase tracking-[0.3em] mb-4">
            Technologies We Work With
          </p>
          <TechMarquee />
        </MotionWrapper>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 bg-mskp-orange rounded-full"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
