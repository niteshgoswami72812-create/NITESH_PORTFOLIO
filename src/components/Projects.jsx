import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { PROJECTS_DATA } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div className="max-w-2xl">
            <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              Featured Work
            </span>
            <h2 className="section-heading mt-3 font-extrabold">Selected Projects</h2>
            <p className="mt-3 text-base text-slate-600">
              Full-stack web platforms, SaaS dashboards, and responsive React applications built with clean architecture and real-world workflows.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500">
            Showing {PROJECTS_DATA.length} Full Stack &amp; Frontend Builds
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.5, delay: 0.06 * idx, ease: [0.22, 1, 0.36, 1] }}
              className="project-card liquid-glass liquid-glass-interactive rounded-3xl p-5 flex flex-col justify-between"
            >
              <div>
                {/* Project Screenshot Thumbnail */}
                <div className="project-thumb-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} application preview`}
                    loading="lazy"
                    className="project-thumb-img"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F4D]/35 via-transparent to-transparent" />
                  <span className="liquid-pill absolute top-3 left-3 rounded-full px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-bold text-[#0B1F4D]">
                    {project.number}
                  </span>
                  <span className="liquid-pill absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold text-[#1D4ED8]">
                    {project.category}
                  </span>
                </div>

                {/* Project Title & Description */}
                <div className="mt-5 px-1">
                  <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-lg sm:text-xl font-bold leading-snug text-[#0B1F4D]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="mt-4 flex flex-wrap gap-1.5 m-0 p-0 list-none"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-blue-50/90 px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-medium text-[#1D4ED8] ring-1 ring-blue-200/70"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Project Action Buttons */}
              <div className="mt-6 pt-4 border-t border-blue-100/80 flex items-center gap-3 px-1">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live Project — ${project.title}`}
                  className="btn-royal-glass inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-semibold no-underline"
                >
                  <span>Live Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub — ${project.title}`}
                    className="btn-frosted-glass inline-flex items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-semibold no-underline"
                  >
                    <SiGithub className="h-4 w-4 text-[#0B1F4D]" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
