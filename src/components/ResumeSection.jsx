import { motion } from 'framer-motion';
import { Download, ExternalLink, FileBadge2, FileText } from 'lucide-react';
import { RESUME_OPTIONS } from '../data/portfolioData';

export default function ResumeSection() {
  return (
    <section aria-label="Resume Downloads" className="relative z-10 py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass rounded-3xl p-5 sm:p-7"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Resume &amp; Credentials
              </p>
              <h2 className="mt-1 font-['Plus_Jakarta_Sans',sans-serif] text-xl sm:text-2xl font-bold text-[#0B1F4D]">
                Download My Resume in Your Preferred Format
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Choose between an applicant-tracking optimized single-page PDF or a visually designed profile resume.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 shrink-0">
              {RESUME_OPTIONS.map((resume) => {
                const isRoyal = resume.variant === 'royal';
                const Icon = isRoyal ? FileText : FileBadge2;

                return (
                  <div
                    key={resume.id}
                    className={`rounded-2xl p-4 transition-all duration-300 ${
                      isRoyal
                        ? 'liquid-glass-royal text-white shadow-lg shadow-blue-600/20'
                        : 'liquid-glass liquid-glass-interactive bg-white/85 text-[#0B1F4D]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                            isRoyal
                              ? 'bg-white/15 text-white ring-1 ring-white/25'
                              : 'bg-blue-50 text-[#2563EB] ring-1 ring-blue-200/70'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p
                            className={`text-xs font-medium ${
                              isRoyal ? 'text-blue-100' : 'text-slate-500'
                            }`}
                          >
                            {resume.subtitle}
                          </p>
                          <p className="font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold tracking-wide">
                            {resume.label}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <a
                        href={resume.fileUrl}
                        download={resume.downloadName}
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold tracking-wide no-underline transition ${
                          isRoyal
                            ? 'bg-white text-[#0B1F4D] hover:bg-blue-50 shadow-sm'
                            : 'btn-royal-glass'
                        }`}
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{resume.label}</span>
                      </a>

                      <a
                        href={resume.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${resume.label} in new tab`}
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl no-underline transition ${
                          isRoyal
                            ? 'bg-white/15 text-white ring-1 ring-white/25 hover:bg-white/25'
                            : 'bg-blue-50 text-[#2563EB] ring-1 ring-blue-200/80 hover:bg-blue-100'
                        }`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
