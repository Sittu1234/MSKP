import type { Metadata } from "next";
import ServicesHero from "@/components/heroes/ServicesHero";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services | MSKP Technologies",
  description:
    "Explore MSKP Technologies services - cloud, AI, software development, DevOps, cybersecurity, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <Services showHeader={false} />
    </>
  );
}
