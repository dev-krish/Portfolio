"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaXTwitter } from "react-icons/fa6";
import { profile } from "@/data/portfolio";

const COMMAND = "whoami --verbose";

const OUTPUT_LINES = [
  { key: "name", value: profile.name },
  { key: "role", value: profile.role },
  { key: "based_in", value: profile.location },
  { key: "status", value: "open to full-time roles & freelance work", accent: "green" as const },
];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) {
        clearInterval(interval);
        setTimeout(() => setShowOutput(true), 250);
      }
    }, 55);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-24 pb-20">
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          {/* Left: copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-raised px-3 py-1 font-mono text-xs text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-green" />
              available for work
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.08] text-text">
              Hi, I&apos;m {profile.name.split(" ")[0]}.
              <br />
              <span className="text-text-muted">{profile.role}.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-text-muted leading-relaxed">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-md bg-green px-4 py-2.5 font-mono text-sm font-medium text-bg hover:bg-green-dim transition-colors"
              >
                view projects
                <ArrowUpRight size={15} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2.5 font-mono text-sm text-text hover:bg-bg-raised transition-colors"
              >
                get in touch
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              {[
                { icon: FaGithub, href: profile.socials.github, label: "GitHub" },
                { icon: FaLinkedin, href: profile.socials.linkedin, label: "LinkedIn" },
                { icon: FaTwitter, href: profile.socials.twitter, label: "Twitter" },
                { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-text-dim hover:text-green transition-colors"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: terminal window */}
          <div className="animate-fade-up">
            <div className="rounded-xl border border-border bg-bg-raised shadow-2xl shadow-black/40">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green/70" />
                <span className="ml-3 font-mono text-xs text-text-dim">
                  krishnendu@portfolio: ~
                </span>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed min-h-[260px]">
                <div className="flex flex-wrap gap-x-2 text-text-muted">
                  <span className="text-green">➜</span>
                  <span className="text-text">
                    {typed}
                    {!showOutput && <span className="caret" />}
                  </span>
                </div>

                {showOutput && (
                  <div className="mt-4 space-y-1.5 animate-fade-up">
                    {OUTPUT_LINES.map((line) => (
                      <div key={line.key} className="flex gap-2">
                        <span className="text-text-dim">{line.key}:</span>
                        <span
                          className={
                            line.accent === "green" ? "text-green" : "text-text"
                          }
                        >
                          {line.value}
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 flex gap-2 text-text-muted">
                      <span className="text-green">➜</span>
                      <span className="caret" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
