import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free strategy call with Apex Vision. Let's discuss your website, SEO, and marketing goals.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
