import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`ng-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="ng-navbar-shell">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group inline-flex items-center gap-2.5 text-left no-underline shrink-0"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0B1F4D] text-sm font-extrabold tracking-tight text-white shadow-md shadow-blue-600/25 ring-1 ring-white/40 transition-transform duration-300 group-hover:scale-105">
            NG
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold text-[#0B1F4D]">
              Nitesh Goswami
            </span>
            <span className="text-[11px] font-medium text-[#2563EB]">
              Full Stack Developer
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 m-0 p-0 list-none">
            {NAV_LINKS.map((link) => {
              const isCurrent = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="ng-nav-link"
                    aria-current={isCurrent ? 'true' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            className="btn-royal-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide no-underline"
          >
            <span>HIRE ME</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200/80 bg-white/80 text-[#0B1F4D] shadow-sm transition hover:bg-blue-50"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Popover */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="ng-mobile-drawer lg:hidden"
          >
            <ul className="grid grid-cols-1 gap-1.5 m-0 p-0 list-none">
              {NAV_LINKS.map((link) => {
                const isCurrent = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={handleLinkClick}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium no-underline transition ${
                        isCurrent
                          ? 'bg-blue-50 text-[#1D4ED8] font-semibold ring-1 ring-blue-200'
                          : 'text-[#0B1F4D] hover:bg-blue-50/70'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isCurrent && (
                        <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
