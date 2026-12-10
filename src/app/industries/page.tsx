import type { Metadata } from "next";
import IndustriesHero from "@/components/heroes/IndustriesHero";
import Industries from "@/components/Industries";

export const metadata: Metadata = {
  title: "Industries | MSKP Technologies",
  description:
    "MSKP Technologies serves Media, Fintech, Healthcare, Retail, Travel, Agritech, and more.",
};

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />
      <Industries showHeader={false} />
    </>
  );
}
