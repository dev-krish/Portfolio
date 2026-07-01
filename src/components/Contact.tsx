import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaXTwitter } from "react-icons/fa6";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32 text-center">
        <p className="font-mono text-xs text-text-dim mb-4">$ mail --compose</p>
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-text max-w-2xl mx-auto">
          Let&apos;s build something worth shipping.
        </h2>
        <p className="mt-5 max-w-xl mx-auto text-text-muted leading-relaxed">
          Open to full-time roles, freelance projects, and interesting
          open-source collaborations. The inbox is always open.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-green px-5 py-3 font-mono text-sm font-medium text-bg hover:bg-green-dim transition-colors"
          >
            <Mail size={16} />
            {profile.email}
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-5">
          {[
            { icon: FaGithub, href: profile.socials.github, label: "GitHub" },
            { icon: FaLinkedin, href: profile.socials.linkedin, label: "LinkedIn" },
            { icon: FaTwitter, href: profile.socials.twitter, label: "Twitter" },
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

      <footer className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-text-dim">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>built with Next.js &amp; Tailwind CSS</span>
        </div>
      </footer>
    </section>
  );
}
