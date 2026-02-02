import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design, SEO solutions, digital marketing, and AI marketing services from Apex Vision. Full-stack growth for modern brands.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
