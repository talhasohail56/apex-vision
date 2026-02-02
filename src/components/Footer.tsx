import Link from "next/link";
import {
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import Container from "./ui/Container";

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Web Design", href: "/services#website-design-development" },
    { label: "SEO", href: "/services#seo-solutions" },
    { label: "Digital Marketing", href: "/services#digital-marketing" },
    { label: "AI Marketing", href: "/services#ai-marketing" },
  ],
};

const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Instagram", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60">
      <Container className="py-12 md:py-20">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-12">
          {/* Brand — spans full width on smallest screens */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-white"
            >
              apex
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                vision
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
              High-performance websites, SEO, and AI marketing for modern
              brands.
            </p>
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Mail size={14} className="flex-shrink-0" />
                <span>hello@apexvision.co</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <MapPin size={14} className="flex-shrink-0" />
                <span>Karachi, Pakistan</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Connect
            </h4>
            <ul className="space-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-white"
                  >
                    {social.label}
                    <ArrowUpRight size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/60 pt-8 text-sm text-zinc-600 md:mt-16 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Apex Vision. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-zinc-400">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-zinc-400">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
