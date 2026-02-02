import type { Metadata } from "next";
import WorkPageClient from "./WorkPageClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies and results from Apex Vision's web design, SEO, and digital marketing projects.",
};

export default function WorkPage() {
  return <WorkPageClient />;
}
