import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION_DATA, TRAINING_INTERNSHIP_DATA } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" tabIndex={-1} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Education Vertical Timeline */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Academic Journey
              </span>
              <h2 className="section-heading mt-3 font-extrabold">Education</h2>
              <p className="mt-2.5 text-base text-slate-600">
                Formal computer science engineering education and foundational academics.
              </p>
            </motion.div>

            <div className="relative mt-10 pl-7 sm:pl-9">
              {/* Vertical Glass Line */}
              <div
                className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-[#2563EB] via-blue-300 to-blue-100"
                aria-hidden="true"
              />

              <div className="space-y-6">
                {EDUCATION_DATA.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    {/* Timeline Node */}
                    <span
                      className="absolute -left-[1.85rem] sm:-left-[2.1rem] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-white ring-4 ring-blue-100 shadow-sm"
                      aria-hidden="true"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                    </span>

                    <div className="liquid-glass liquid-glass-interactive rounded-3xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.period}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                            item.status === 'In Progress'
                              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-['Plus_Jakarta_Sans',sans-serif] text-lg font-bold text-[#0B1F4D]">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">{item.institution}</p>
                      <p className="text-xs font-medium text-slate-500">{item.board}</p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>

          {/* Training & Internship Glass Timeline */}
          <div id="experience" className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                Practical Experience
              </span>
              <h2 className="section-heading mt-3 font-extrabold">Training &amp; Internship</h2>
              <p className="mt-2.5 text-base text-slate-600">
                Industry-aligned Generative AI full-stack training and frontend engineering internships.
              </p>
            </motion.div>

            <div className="relative mt-10 pl-7 sm:pl-9">
              <div
                className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-[#0B1F4D] via-[#2563EB] to-blue-100"
                aria-hidden="true"
              />

              <div className="space-y-6">
                {TRAINING_INTERNSHIP_DATA.map((item, idx) => {
                  const isTraining = item.id === 'edzor-training';
                  const Icon = isTraining ? Sparkles : Award;

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                      className="relative"
                    >
                      <span
                        className="absolute -left-[1.85rem] sm:-left-[2.1rem] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-white ring-4 ring-blue-100 shadow-sm"
                        aria-hidden="true"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-[#0B1F4D]" />
                      </span>

                      <div className="liquid-glass liquid-glass-interactive rounded-3xl p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4D] px-3 py-1 text-xs font-semibold text-white">
                            <Icon className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                            {item.type}
                          </span>
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="mt-4 font-['Plus_Jakarta_Sans',sans-serif] text-lg sm:text-xl font-bold text-[#0B1F4D]">
                          {item.role}
                        </h3>
                        <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#1D4ED8]">
                          {item.organization}
                        </p>

                        <ul className="mt-4 space-y-2 text-sm text-slate-600 m-0 pl-0 list-none">
                          {item.highlights.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
