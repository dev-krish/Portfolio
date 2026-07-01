"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const links = [
  { href: "#journey", label: "journey.log" },
  { href: "#skills", label: "skills.json" },
  { href: "#projects", label: "projects/" },
  { href: "#open-source", label: "open-source.diff" },
  { href: "#contact", label: "contact.sh" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? "border-border bg-bg/90 backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 py-3.5">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm text-text hover:text-green transition-colors"
        >
          <span className="text-green">~/</span>
          <span className="font-medium">{profile.handle}</span>
        </a>

        <ul className="hidden md:flex items-center gap-1 font-mono text-xs">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded px-3 py-1.5 text-text-muted hover:text-text hover:bg-bg-raised transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.socials.resume}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-green-dim/40 bg-green-bg px-3 py-1.5 font-mono text-xs text-green hover:bg-green/20 transition-colors"
        >
          resume.pdf
        </a>
      </nav>
    </header>
  );
}
