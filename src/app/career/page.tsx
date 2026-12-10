import type { Metadata } from "next";
import CareerHero from "@/components/heroes/CareerHero";
import Career from "@/components/Career";

export const metadata: Metadata = {
  title: "Career | MSKP Technologies",
  description:
    "Join MSKP Technologies. Explore current openings, internships, and life at MSKP in Noida.",
};

export default function CareerPage() {
  return (
    <>
      <CareerHero />
      <Career />
    </>
  );
}
