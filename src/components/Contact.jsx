import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import { CONTACT_DATA } from '../data/portfolioData';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setStatusNote('Email address copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusNote(`Email: ${CONTACT_DATA.email}`);
    }
  };

  const handleInquirySubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Prospective Client'}`
    );
    const body = encodeURIComponent(
      `Hi Nitesh,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}\n`
    );
    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
    setStatusNote('Opening your email application with your message.');
  };

  return (
    <section id="contact" tabIndex={-1} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass-royal relative overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-12 text-white"
        >
          {/* Decorative Ambient Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-400/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-300/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left Side: Heading, Contact Info & Direct Buttons */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-blue-100 ring-1 ring-white/25">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Contact &amp; Hire Me
              </span>

              <h2 className="mt-4 font-['Plus_Jakarta_Sans',sans-serif] text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {CONTACT_DATA.heading}
              </h2>

              <p className="mt-3 max-w-lg text-base leading-relaxed text-blue-100/90">
                {CONTACT_DATA.description}
              </p>

              {/* Contact Info Cards */}
              <div className="mt-7 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3.5 ring-1 ring-white/20 backdrop-blur-md">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                        Email
                      </p>
                      <p className="truncate text-sm sm:text-base font-semibold text-white">
                        {CONTACT_DATA.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3.5 ring-1 ring-white/20 backdrop-blur-md">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Phone
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white">
                      {CONTACT_DATA.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3.5 ring-1 ring-white/20 backdrop-blur-md">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white">
                      {CONTACT_DATA.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Email Me, Call Me, HIRE ME */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0B1F4D] shadow-lg transition hover:bg-blue-50 no-underline"
                >
                  <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Email Me</span>
                </a>

                <a
                  href={`tel:${CONTACT_DATA.phone}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/25 no-underline"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Me</span>
                </a>

                <a
                  href="#contact-inquiry-name"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    document.getElementById('contact-inquiry-name')?.focus();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-bold text-white ring-1 ring-white/30 shadow-md transition hover:bg-blue-500 no-underline"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>HIRE ME</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Connect:
                </span>
                <a
                  href={CONTACT_DATA.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-xs sm:text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/22 no-underline"
                >
                  <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={CONTACT_DATA.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-xs sm:text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/22 no-underline"
                >
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Right Side: Interactive Quick Inquiry Glass Card */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleInquirySubmit}
                className="rounded-3xl bg-white/12 p-6 sm:p-8 ring-1 ring-white/25 backdrop-blur-xl"
              >
                <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-xl font-bold text-white">
                  Send a Quick Message
                </h3>
                <p className="mt-1 text-sm text-blue-100/85">
                  Share your project idea or opportunity and launch a pre-filled email directly.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-inquiry-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-blue-100"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-inquiry-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rahul Sharma"
                      className="mt-1.5 w-full rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-blue-200/60 focus:border-white focus:bg-white/15 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-inquiry-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-blue-100"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-inquiry-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-blue-200/60 focus:border-white focus:bg-white/15 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-blue-100"
                    >
                      Project Details / Message
                    </label>
                    <textarea
                      id="contact-inquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, or role..."
                      className="mt-1.5 w-full resize-none rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-blue-200/60 focus:border-white focus:bg-white/15 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-[#0B1F4D] shadow-lg transition hover:bg-blue-50 cursor-pointer"
                >
                  <Send className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Send Message via Email</span>
                </button>

                <p className="mt-3 min-h-[1.25rem] text-xs text-blue-100" aria-live="polite">
                  {statusNote}
                </p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
