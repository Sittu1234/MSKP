import type { Metadata } from "next";
import AboutHero from "@/components/heroes/AboutHero";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About Us | MSKP Technologies",
  description:
    "Learn about MSKP Technologies - a Noida-based IT company delivering web, mobile, cloud, and AI solutions.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <About showHeader={false} />
    </>
  );
}
