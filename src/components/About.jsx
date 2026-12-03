import { motion } from 'framer-motion';
import { Compass, Cpu, Database, LayoutGrid, Target } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [Cpu, Database, LayoutGrid, Compass];

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            Who I Am
          </span>
          <h2 className="section-heading mt-3 font-extrabold">{ABOUT_DATA.heading}</h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Narrative Liquid Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass liquid-glass-interactive lg:col-span-6 rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D4ED8] ring-1 ring-blue-200/70">
                Python Full Stack Developer
              </div>
              <div className="mt-5 space-y-4 text-base sm:text-[1.0625rem] leading-relaxed text-slate-600">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-blue-100/80 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Engineering Focus
                </p>
                <p className="mt-0.5 font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold text-[#0B1F4D]">
                  Clean Code • Scalable Architecture • Intuitive UX
                </p>
              </div>
              <a
                href="#contact"
                className="btn-royal-glass rounded-full px-5 py-2 text-xs font-semibold no-underline"
              >
                Let’s Connect
              </a>
            </div>
          </motion.div>

          {/* 4 Glass Highlight Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_DATA.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                  className="liquid-glass liquid-glass-interactive rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-md shadow-blue-600/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                      {item.label}
                    </p>
                    <h3 className="mt-1 font-['Plus_Jakarta_Sans',sans-serif] text-base font-bold text-[#0B1F4D]">
                      {item.value}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
