import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Code2, MapPin, Sparkles } from 'lucide-react';
import { SiDjango, SiFigma, SiGooglegemini, SiMysql, SiPython, SiReact } from 'react-icons/si';
import { HERO_DATA } from '../data/portfolioData';
import './Hero.css';

function useTypingRole(roles, shouldReduceMotion) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(roles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;

    const currentRole = roles[roleIndex];
    let timeoutDelay = isDeleting ? 42 : 78;

    if (!isDeleting && charCount === currentRole.length) {
      timeoutDelay = 1750;
    } else if (isDeleting && charCount === 0) {
      timeoutDelay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, timeoutDelay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex, roles, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return roles[0];
  }
  return roles[roleIndex].slice(0, charCount);
}

const FLOATING_TECH = [
  {
    name: 'Python',
    icon: SiPython,
    color: '#2563EB',
    positionClass: 'top-3 -left-3 sm:top-6 sm:-left-6 float-badge-1',
  },
  {
    name: 'React.js',
    icon: SiReact,
    color: '#0EA5E9',
    positionClass: 'top-8 -right-3 sm:top-10 sm:-right-6 float-badge-2',
  },
  {
    name: 'Django',
    icon: SiDjango,
    color: '#0B1F4D',
    positionClass: 'bottom-16 -left-4 sm:bottom-14 sm:-left-8 float-badge-3',
  },
  {
    name: 'MySQL',
    icon: SiMysql,
    color: '#1D4ED8',
    positionClass: 'bottom-4 right-2 sm:bottom-8 sm:-right-4 float-badge-4',
  },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const typedText = useTypingRole(HERO_DATA.typingRoles, shouldReduceMotion);

  return (
    <section id="home" tabIndex={-1} className="hero-section">
      {/* Ambient Glowing Blue Orbs */}
      <div className="hero-glow-orb-primary ambient-orb ambient-orb-slow" aria-hidden="true" />
      <div className="hero-glow-orb-secondary ambient-orb ambient-orb-slower" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Availability Pill */}
            <div className="liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-[#0B1F4D] mb-6">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>{HERO_DATA.availability}</span>
            </div>

            {/* Main Heading */}
            <h1 className="hero-heading font-extrabold">
              {HERO_DATA.greeting}{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#0B1F4D] bg-clip-text text-transparent">
                {HERO_DATA.name}
              </span>
            </h1>

            {/* Title & Typing Effect */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] ring-1 ring-blue-200/80">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                {HERO_DATA.title}
              </span>
              <p
                className="font-['JetBrains_Mono',monospace] text-base sm:text-lg font-semibold text-[#0B1F4D]"
                aria-live="off"
              >
                <span>{typedText}</span>
                {!shouldReduceMotion && <span className="typing-cursor" aria-hidden="true" />}
              </p>
            </div>

            {/* Introduction */}
            <p className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-slate-600">
              {HERO_DATA.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="btn-royal-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold no-underline"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-frosted-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold no-underline"
              >
                <Sparkles className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>HIRE ME</span>
              </a>
            </div>

            {/* Quick Location & Tech Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs sm:text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                {HERO_DATA.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <SiFigma className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <SiGooglegemini className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Full Stack • REST APIs • GenAI Workflows</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Personal Photograph with Liquid Glass Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 sm:w-80 md:w-[21.5rem]">
              {/* Soft Blue Glowing Aura Behind Portrait */}
              <div
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/25 via-sky-400/20 to-indigo-500/20 blur-2xl"
                aria-hidden="true"
              />

              {/* Circular Liquid Glass Border */}
              <div className="hero-portrait-frame">
                <div className="hero-portrait-inner">
                  <img
                    src={HERO_DATA.profileImage}
                    alt="Nitesh Goswami, Python Full Stack Developer"
                    className="h-full w-full object-cover object-top"
                    fetchPriority="high"
                  />
                </div>
              </div>

              {/* Floating Glass Tech Icon Badges */}
              {FLOATING_TECH.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className={`liquid-pill absolute ${item.positionClass} inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold text-[#0B1F4D]`}
                  >
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: item.color }}
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
