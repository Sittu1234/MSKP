"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import MotionWrapper, { StaggerContainer, StaggerItem } from "./MotionWrapper";

const topStats = [
  { value: "25+", label: "Team Members" },
  { value: "50+", label: "Strategic Customers" },
  { value: "10+", label: "Countries" },
  { value: "5+", label: "Years of Engineering Expertise" },
];

const valueCards = [
  {
    icon: Lightbulb,
    title: "Fairness",
    desc: "Unbiased in decisions and accountable in every engagement.",
  },
  {
    icon: Users,
    title: "Integrity",
    desc: "Honesty, transparency, and trust at the core of every interaction.",
  },
  {
    icon: Handshake,
    title: "Respect",
    desc: "We value people, perspectives, and partnerships across teams.",
  },
  {
    icon: ShieldCheck,
    title: "Sincerity",
    desc: "Practical commitments and dependable delivery, every time.",
  },
  {
    icon: Sparkles,
    title: "Transparency",
    desc: "Open communication, clear reporting, and visible progress.",
  },
];

const setApartCards = [
  {
    title: "Client Partnership",
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Collaborative Culture",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Global Execution",
    image:
      "https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?auto=format&fit=crop&w=1200&q=80",
  },
];

const milestones = [
  "Intelligent Engineering",
  "Digital Engineering Services",
  "Cloud & DevOps",
  "AI-led Automation",
];

const geographies = [
  { region: "North America", centers: "2 Delivery Centres", members: "8 Associates" },
  { region: "Europe", centers: "2 Delivery Centres", members: "6 Associates" },
  { region: "India", centers: "3 Delivery Centres", members: "9 Associates" },
  { region: "APAC", centers: "1 Delivery Centre", members: "2 Associates" },
];

export default function About({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="about" className="bg-mskp-gray relative overflow-hidden">
      <motion.div
        className="absolute -right-32 top-0 w-64 h-64 bg-mskp-orange/5 rounded-full blur-3xl"
        animate={{ x: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <MotionWrapper className="text-center pt-24 mb-14">
            <span className="text-mskp-orange font-semibold tracking-widest text-sm uppercase">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-mskp-navy mt-3">
              Who We <span className="text-mskp-orange">Are</span>
            </h2>
            <p className="text-mskp-text-light mt-4 max-w-2xl mx-auto text-lg">
              MSKP Technologies is a growth-focused IT company helping businesses
              build secure digital platforms, modernize operations, and scale with
              confidence.
            </p>
          </MotionWrapper>
        )}

        <MotionWrapper className="pt-16 pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-black">
            <div className="relative h-[420px] sm:h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80"
                alt="Digital future technology"
                fill
                className="object-cover opacity-60"
                sizes="(max-width: 1024px) 100vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
              <div className="absolute left-8 sm:left-12 top-12 sm:top-20 max-w-xl">
                <p className="text-white text-4xl sm:text-6xl font-extrabold leading-tight">
                  Designing
                  <span className="block text-cyan-400">Tomorrow Together</span>
                </p>
              </div>
            </div>

            <div className="bg-cyan-600 grid grid-cols-2 lg:grid-cols-4 divide-x divide-cyan-500">
              {topStats.map((item) => (
                <div key={item.label} className="p-6 sm:p-8">
                  <p className="text-white text-3xl font-extrabold">{item.value}</p>
                  <p className="text-cyan-50 text-sm mt-2">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>

        <div className="pb-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <MotionWrapper direction="left">
            <h3 className="text-4xl sm:text-5xl font-extrabold text-mskp-navy leading-tight">
              We Apply Imagination to
              <span className="block text-cyan-600">Solve Problems that Matter</span>
            </h3>
            <p className="text-mskp-text-light text-lg mt-6 leading-relaxed">
              Partnering with customers across industries, we build digital,
              autonomous, and sustainable solutions that solve present challenges
              and prepare organizations for tomorrow.
            </p>
            <p className="text-mskp-text-light text-lg mt-4 leading-relaxed">
              Our mission is to empower teams with reliable engineering, strong
              partnerships, and innovation-led execution for long-term growth.
            </p>
          </MotionWrapper>

          <MotionWrapper direction="right" delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-72 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80"
                  alt="Professional woman smiling"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 300px"
                />
              </div>
              <div className="relative h-72 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80"
                  alt="Engineer at work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 300px"
                />
              </div>
            </div>
          </MotionWrapper>
        </div>

        <div className="py-20 bg-black rounded-3xl px-6 sm:px-10 lg:px-12 mb-24">
          <MotionWrapper>
            <h3 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Guided by a Lighthouse of
              <span className="block text-cyan-400">Values First</span>
            </h3>
            <p className="text-white/70 max-w-3xl mt-5 text-lg">
              Our values guide the way we treat customers, associates, and
              stakeholders, while driving differentiation in everything we build.
            </p>
          </MotionWrapper>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">
            {valueCards.map((item) => (
              <StaggerItem key={item.title}>
                <div className="border-l-2 border-cyan-400/70 pl-4 pr-2 py-2">
                  <item.icon className="w-5 h-5 text-cyan-300 mb-3" />
                  <p className="text-white text-2xl font-semibold">{item.title}</p>
                  <p className="text-white/70 text-sm mt-2">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <div className="pb-24">
          <MotionWrapper className="grid lg:grid-cols-2 gap-8 items-start mb-8">
            <h3 className="text-4xl sm:text-5xl font-extrabold text-mskp-navy">
              What Sets <span className="text-cyan-600">Us Apart</span>
            </h3>
            <p className="text-mskp-text-light text-lg leading-relaxed">
              We design tomorrow by putting people at the center, ensuring
              customer-centricity, and pushing boundaries of innovation through
              data, AI, and engineering excellence.
            </p>
          </MotionWrapper>

          <div className="grid md:grid-cols-3 gap-4">
            {setApartCards.map((item) => (
              <MotionWrapper key={item.title}>
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <p className="absolute left-4 bottom-4 text-white font-bold text-lg">
                    {item.title}
                  </p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>

        <div className="pb-24">
          <MotionWrapper className="mb-8">
            <h3 className="text-4xl sm:text-5xl font-extrabold text-mskp-navy leading-tight">
              The Milestones of Our Journey
              <span className="text-cyan-600"> Drive Intelligent Engineering</span>
            </h3>
          </MotionWrapper>

          <MotionWrapper className="bg-white border border-gray-100 rounded-2xl shadow-mskp-card p-6 sm:p-8">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8">
              <div className="space-y-2">
                {milestones.map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center justify-between rounded-xl px-4 py-4 ${
                      i < 2 ? "bg-cyan-50 text-mskp-navy" : "bg-mskp-gray text-mskp-text-light"
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{item}</p>
                    </div>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="rounded-xl bg-mskp-gray p-5">
                  <p className="font-bold text-mskp-navy">2020 Onwards</p>
                  <p className="text-sm text-mskp-text-light mt-1">
                    Built AI-led engineering capabilities and expanded delivery
                    footprint with multi-domain project execution.
                  </p>
                </div>
                <div className="rounded-xl bg-mskp-gray p-5">
                  <p className="font-bold text-mskp-navy">2016 - 2019</p>
                  <p className="text-sm text-mskp-text-light mt-1">
                    Strengthened cloud and enterprise software development services.
                  </p>
                </div>
                <div className="rounded-xl bg-mskp-gray p-5">
                  <p className="font-bold text-mskp-navy">Foundation Stage</p>
                  <p className="text-sm text-mskp-text-light mt-1">
                    Focused on product engineering and long-term customer
                    partnerships.
                  </p>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>

        <div className="pb-24">
          <MotionWrapper className="bg-black rounded-3xl px-6 sm:px-10 lg:px-12 py-14">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
              <div>
                <h3 className="text-4xl sm:text-5xl font-extrabold text-white">
                  Across <span className="text-cyan-400">Geographies</span>
                </h3>
                <p className="text-white/70 text-lg mt-5 leading-relaxed">
                  We leverage our global presence to deliver transformative
                  solutions that anticipate and meet dynamic business needs.
                </p>
                <div className="mt-8 space-y-2 text-white/80">
                  <p className="flex items-center gap-2">
                    <Globe2 className="w-4 h-4 text-cyan-300" /> Presence
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-mskp-orange" /> Headquarters
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {geographies.map((item) => (
                  <div key={item.region} className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <p className="text-cyan-300 font-bold">{item.region}</p>
                    <p className="text-white mt-2">{item.centers}</p>
                    <p className="text-white/70 text-sm mt-1">{item.members}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
