import { motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  MessageSquareCode,
  Sparkles,
  Terminal,
  Wand2,
  Webhook,
  Workflow,
} from 'lucide-react';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiDjango,
  SiFigma,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPython,
  SiReact,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  figma: { Icon: SiFigma, color: '#2563EB' },
  html5: { Icon: SiHtml5, color: '#E34F26' },
  css3: { Icon: FaCss3Alt, color: '#1572B6' },
  javascript: { Icon: SiJavascript, color: '#D97706' },
  react: { Icon: SiReact, color: '#0284C7' },
  python: { Icon: SiPython, color: '#2563EB' },
  pythonAdv: { Icon: Terminal, color: '#0B1F4D' },
  django: { Icon: SiDjango, color: '#0F5132' },
  drf: { Icon: Layers, color: '#1D4ED8' },
  api: { Icon: Webhook, color: '#2563EB' },
  mysql: { Icon: SiMysql, color: '#1D4ED8' },
  git: { Icon: SiGit, color: '#EA580C' },
  github: { Icon: SiGithub, color: '#0B1F4D' },
  vscode: { Icon: VscVscode, color: '#2563EB' },
  agile: { Icon: Workflow, color: '#1D4ED8' },
  prompt: { Icon: Wand2, color: '#FFFFFF' },
  ai: { Icon: Bot, color: '#FFFFFF' },
  chatgpt: { Icon: MessageSquareCode, color: '#FFFFFF' },
  gemini: { Icon: SiGooglegemini, color: '#FFFFFF' },
  sparkles: { Icon: Sparkles, color: '#FFFFFF' },
};

const CATEGORY_HEADER_ICONS = {
  frontend: Code2,
  backend: Cpu,
  tools: GitBranch,
  genai: Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
            Technical Arsenal
          </span>
          <h2 className="section-heading mt-3 font-extrabold">Skills &amp; Technologies</h2>
          <p className="mt-3 text-base text-slate-600">
            A full-stack engineering toolkit blending Python backend reliability, modern React interfaces, and Generative AI superpowers.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isGenAI = category.id === 'genai';
            const HeaderIcon = CATEGORY_HEADER_ICONS[category.id] || Code2;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-3xl p-6 sm:p-8 ${
                  isGenAI
                    ? 'liquid-glass-royal text-white transition-transform duration-300 hover:-translate-y-1'
                    : 'liquid-glass liquid-glass-interactive'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        isGenAI
                          ? 'bg-white/15 text-blue-100 ring-1 ring-white/25'
                          : 'bg-blue-50 text-[#2563EB] ring-1 ring-blue-200/80'
                      }`}
                    >
                      {category.badge}
                    </span>
                    <h3
                      className={`mt-3 font-['Plus_Jakarta_Sans',sans-serif] text-lg sm:text-xl font-extrabold tracking-tight ${
                        isGenAI ? 'text-white' : 'text-[#0B1F4D]'
                      }`}
                    >
                      {category.title}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      isGenAI
                        ? 'bg-white/15 text-white ring-1 ring-white/30'
                        : 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-md shadow-blue-600/20'
                    }`}
                  >
                    <HeaderIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-3 m-0 p-0 list-none">
                  {category.skills.map((skill) => {
                    const iconEntry = SKILL_ICON_MAP[skill.iconKey] || {
                      Icon: Code2,
                      color: '#2563EB',
                    };
                    const SkillIcon = iconEntry.Icon;

                    return (
                      <li key={skill.name}>
                        <div
                          className={`group inline-flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                            isGenAI
                              ? 'bg-white/12 text-white ring-1 ring-white/20 hover:bg-white/22'
                              : 'bg-white/85 text-[#0B1F4D] ring-1 ring-blue-100 shadow-sm hover:ring-blue-300 hover:bg-blue-50/70'
                          }`}
                        >
                          <SkillIcon
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                            style={{ color: iconEntry.color }}
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
