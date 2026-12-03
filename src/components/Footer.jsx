import { Mail, Phone } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import { CONTACT_DATA, NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative mt-8 border-t border-blue-200/40 bg-[#0B1F4D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Brand Identity */}
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-blue-400 text-base font-extrabold tracking-tight text-white shadow-lg shadow-blue-600/30 ring-1 ring-white/30">
                NG
              </span>
              <div>
                <p className="font-['Plus_Jakarta_Sans',sans-serif] text-lg font-bold text-white">
                  Nitesh Goswami
                </p>
                <p className="text-sm text-blue-200">Python Full Stack Developer</p>
              </div>
            </div>

            {/* Footer Navigation */}
            <nav aria-label="Footer">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 m-0 p-0 list-none">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-sm font-medium text-blue-100/90 transition hover:text-white no-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a
                href={CONTACT_DATA.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nitesh Goswami LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-[#2563EB] no-underline"
              >
                <FaLinkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_DATA.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nitesh Goswami GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-[#2563EB] no-underline"
              >
                <SiGithub className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                aria-label="Email Nitesh Goswami"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-[#2563EB] no-underline"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${CONTACT_DATA.phone}`}
                aria-label="Call Nitesh Goswami"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-[#2563EB] no-underline"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/80">
            <p>© 2026 Nitesh Goswami. All Rights Reserved.</p>
            <p>Crafted with React, Tailwind CSS, Framer Motion &amp; Liquid Glass UI</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
