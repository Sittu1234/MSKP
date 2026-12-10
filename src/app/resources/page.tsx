import type { Metadata } from "next";
import ResourcesHero from "@/components/heroes/ResourcesHero";
import Resources from "@/components/Resources";

export const metadata: Metadata = {
  title: "Resources | MSKP Technologies",
  description:
    "Blog, case studies, portfolio, AI solutions, and insights from MSKP Technologies.",
};

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />
      <Resources />
    </>
  );
}
