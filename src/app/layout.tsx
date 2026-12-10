import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import SiteLayout from "@/components/SiteLayout";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "MSKP Technologies | Software, Cloud & AI Solutions",
  description:
    "MSKP Technologies — a Noida-based IT company delivering Gen AI, cloud engineering, web & mobile apps, and digital transformation for growing businesses.",
  keywords: [
    "MSKP Technologies",
    "IT company",
    "web development",
    "mobile apps",
    "cloud solutions",
    "Noida",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="antialiased">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
