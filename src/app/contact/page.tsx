import type { Metadata } from "next";
import ContactHero from "@/components/heroes/ContactHero";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact Us | MSKP Technologies",
  description:
    "Get in touch with MSKP Technologies for your next software, cloud, or AI project.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Contact showHeader={false} />
    </>
  );
}
