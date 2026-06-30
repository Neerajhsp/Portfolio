import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import { NAV_LINKS } from "../../utils/constants";

const icons = { github: Github, linkedin: Linkedin, mail: Mail };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-base-950">
      <div className="section-container py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div>
            <a href="#home" className="font-display text-lg font-semibold">
              <span className="heading-gradient">N</span>K
              <span className="text-ink-400">.dev</span>
            </a>
            <p className="text-ink-400 text-sm mt-4 leading-relaxed max-w-xs">
              {personalInfo.status} building real software with frontend
              engineering, Python and C++.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-200 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-400 hover:text-signal-cyan transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-200 mb-4">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              {[
                { id: "github", url: personalInfo.github },
                { id: "linkedin", url: personalInfo.linkedin },
                { id: "mail", url: `mailto:${personalInfo.email}` },
              ].map((s) => {
                const Icon = icons[s.id as keyof typeof icons];
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target={s.id !== "mail" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.id}
                    className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
            <p className="text-ink-400 text-sm mt-5">{personalInfo.email}</p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-400">
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-400 font-mono">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
