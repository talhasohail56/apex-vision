import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Apex Vision builds clean, measurable growth systems. Learn about our mission, values, and team.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
