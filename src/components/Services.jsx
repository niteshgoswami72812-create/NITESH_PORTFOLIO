import { motion } from 'framer-motion';
import {
  Database,
  Layers,
  Layout,
  PenTool,
  Server,
  Smartphone,
  Sparkles,
  Webhook,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';

const SERVICE_ICONS = {
  layers: Layers,
  layout: Layout,
  server: Server,
  smartphone: Smartphone,
  webhook: Webhook,
  database: Database,
  penTool: PenTool,
  sparkles: Sparkles,
};

export default function Services() {
  return (
    <section id="services" tabIndex={-1} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
            What I Offer
          </span>
          <h2 className="section-heading mt-3 font-extrabold">Services</h2>
          <p className="mt-3 text-base text-slate-600">
            End-to-end engineering and UI design services tailored for scalable, responsive, and modern digital products.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey] || Layers;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.05 * idx, ease: [0.22, 1, 0.36, 1] }}
                className="liquid-glass liquid-glass-interactive group relative overflow-hidden rounded-3xl p-6 flex flex-col justify-between"
              >
                {/* Top specular accent line */}
                <div
                  className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#2563EB]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#0B1F4D] text-white shadow-md shadow-blue-600/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-['JetBrains_Mono',monospace] text-xs font-semibold text-blue-500/80">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-['Plus_Jakarta_Sans',sans-serif] text-base sm:text-lg font-bold leading-snug text-[#0B1F4D]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
