import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, useReducedMotion, MotionConfig } from 'motion/react';
import { MapPin, Mail, Briefcase, Code2, GraduationCap, Download, ShieldCheck, Menu, X, Sun, Moon, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/auth';
import { useThemeStore } from '../store/theme';
import {
  identity,
  about,
  tagline,
  sideProjects,
  experience,
  earlier,
  skills,
  education,
  hexToRgbTriplet,
  proofPoints,
  aiHarness,
} from '../data/profile';

function CompanyLogo({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  const initial = alt?.charAt(0)?.toUpperCase() || '?';

  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary font-bold text-sm ${className}`}>
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`rounded-lg bg-white/10 object-contain p-1 ${className}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function LinkedinIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(92,125,109,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(92,125,109,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
    </div>
  );
}

function ParallaxSection({ children, offset = 50, className = '' }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const eff = Math.min(offset, 24);
  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [eff, -eff]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

export default function MePage() {
  const heroRef = useRef(null);
  const [showStickyIdentity, setShowStickyIdentity] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { hash } = useLocation();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggle);
  useEffect(() => {
    const id = hash.slice(1);
    if (!['about-me', 'side-projects-title'].includes(id)) return;
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: 'start', behavior: 'auto' });
      });
    });
    return () => { cancelAnimationFrame(firstFrame); cancelAnimationFrame(secondFrame); };
  }, [hash]);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, prefersReducedMotion ? 0 : 64]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  useMotionValueEvent(heroProgress, 'change', (progress) => {
    setShowStickyIdentity(progress >= 0.82);
  });

  useEffect(() => {
    setShowStickyIdentity(heroProgress.get() >= 0.82);
  }, [heroProgress, hash]);

  useEffect(() => {
    if (!profileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setProfileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [profileMenuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        <GridBackground />

        <div className="fixed inset-x-0 top-3 z-50 px-4 sm:px-6 pointer-events-none">
          <div className="mx-auto flex max-w-5xl items-start justify-end gap-2">
            <AnimatePresence>
              {showStickyIdentity && (
                <motion.div
                  role="region"
                  aria-label="Persistent profile summary"
                  className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl border border-border bg-card px-3 py-2.5 shadow-md pointer-events-auto sm:px-4"
                  style={{ backgroundColor: 'var(--color-card)' }}
                  initial={{ y: -12 }}
                  animate={{ y: 0 }}
                  exit={{ y: -8 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-semibold leading-tight">Phat Pham<span className="text-primary">.</span></p>
                  <p className="truncate text-[10px] sm:text-xs text-muted-foreground">Senior Engineer · AI-native platforms &amp; payments</p>
                </div>
                <a
                  href={`${import.meta.env.BASE_URL}${identity.cvFile}`}
                  download={identity.cvDownloadName}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-2.5 py-2 text-xs font-medium hover:border-primary/50 hover:text-primary transition-colors sm:px-3"
                  aria-label="Download Phat Pham's CV"
                >
                  <Download size={14} aria-hidden="true" /> <span className="hidden sm:inline">CV</span>
                </a>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative shrink-0 pointer-events-auto">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((open) => !open)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-sm transition-colors hover:border-primary/50 hover:text-primary"
                aria-label={profileMenuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={profileMenuOpen}
                aria-controls="profile-navigation"
              >
                {profileMenuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
              </button>
              <AnimatePresence>
                {profileMenuOpen && (
                  <motion.nav
                    id="profile-navigation"
                    aria-label="Profile navigation"
                    className="absolute right-0 top-[calc(100%+0.5rem)] w-48 rounded-xl border border-border bg-card p-1.5 shadow-lg"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                  >
                    <NavLink to="/me" end onClick={() => setProfileMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">Portfolio</NavLink>
                    <NavLink to="/blog" onClick={() => setProfileMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">Writing</NavLink>
                    {user && <NavLink to="/editor" onClick={() => setProfileMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">Editor</NavLink>}
                    <div className="my-1 border-t border-border" />
                    <button type="button" onClick={() => { toggleTheme(); setProfileMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-muted">
                      {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                      Switch to {theme === 'dark' ? 'light' : 'dark'} theme
                    </button>
                    {user && <button type="button" onClick={() => { logout(); setProfileMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-muted"><LogOut size={16} aria-hidden="true" />Log out</button>}
                  </motion.nav>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <section ref={heroRef} aria-labelledby="page-title" className="relative min-h-[72vh] flex items-center justify-center px-4 sm:px-6 py-16">
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="max-w-5xl mx-auto w-full"
          >
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-primary mb-5">{identity.role} · {identity.location}</p>
            <h1 id="page-title" className="text-5xl sm:text-7xl md:text-8xl font-semibold tracking-[-0.06em] leading-[0.95]">{identity.name}<span className="text-primary">.</span></h1>
            <p className="mt-7 max-w-3xl text-xl sm:text-2xl leading-relaxed text-muted-foreground">{tagline}</p>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground/80">8+ years across travel, payments, public safety, and e-commerce. Hands-on from product discovery through production.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`${import.meta.env.BASE_URL}${identity.cvFile}`} download={identity.cvDownloadName} className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                <Download size={16} aria-hidden="true" /> Download CV
              </a>
              <a href={`mailto:${identity.email}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-sm font-medium hover:border-primary/50 transition-colors">
                <Mail size={16} aria-hidden="true" /> Get in touch
              </a>
              <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn profile (opens in new tab)">
                <LinkedinIcon size={15} /> LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="mt-5 text-xs text-muted-foreground"><MapPin size={13} className="inline mr-1" aria-hidden="true" />Berlin, Germany · <a className="underline underline-offset-4" href={`mailto:${identity.email}`}>{identity.email}</a></p>
          </motion.div>
        </section>

        {/* About */}
        <section id="about-me" tabIndex={-1} aria-label="About me" className="scroll-mt-6">
          <ParallaxSection offset={30} className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
            <motion.p
              className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {about}
            </motion.p>
          </ParallaxSection>
        </section>

        <section aria-label="Selected outcomes" className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-border">
            {proofPoints.map((point) => <div key={point.value} className="py-5 sm:px-5 border-b sm:border-b-0 sm:border-r last:border-0 border-border">
              <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-primary">{point.value}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.label}</p>
            </div>)}
          </div>
        </section>

        <section aria-labelledby="ai-harness-title" className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
          <div className="rounded-2xl border border-border bg-card/70 p-5 sm:p-8">
            <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-[0.18em]">
              <ShieldCheck size={16} aria-hidden="true" /> AI-native engineering
            </div>
            <h2 id="ai-harness-title" className="mt-3 max-w-2xl text-2xl sm:text-3xl font-semibold tracking-tight">{aiHarness.title}</h2>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-muted-foreground">{aiHarness.description}</p>
            <ol className="mt-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-7">
              {aiHarness.steps.map((step) => (
                <li key={step.number} className="border-t border-border pt-3">
                  <p className="font-mono text-xs text-primary">{step.number}</p>
                  <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="Work experience" className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6 sm:space-y-8 relative">
          <ParallaxSection offset={20}>
            <h2 className="flex items-center justify-center gap-2 text-xl sm:text-2xl font-semibold">
              <Briefcase size={20} className="text-primary" aria-hidden="true" />
              Experience
            </h2>
          </ParallaxSection>

          <div className="relative space-y-4 sm:space-y-6">
            {/* Timeline line (desktop only) */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden sm:block" />

            {experience.map((job, i) => {
              const rgb = hexToRgbTriplet(job.accent);
              const bg = `rgba(${rgb}, 0.08)`;
              const border = `rgba(${rgb}, 0.25)`;
              return (
                <motion.div
                  key={job.company}
                  className="rounded-xl p-4 sm:p-6 space-y-3 sm:ml-12 transition-colors duration-200"
                  style={{
                    background: bg,
                    border: `1px solid ${border}`,
                  }}
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Timeline dot (desktop only) */}
                  <div
                    className="absolute -left-[calc(3rem-5px)] top-8 w-2.5 h-2.5 rounded-full border-2 border-background hidden sm:block"
                    style={{ backgroundColor: job.accent }}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-2 sm:gap-3">
                    <div className="flex items-start gap-3">
                      <CompanyLogo
                        src={job.logo}
                        alt={job.company}
                        className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground text-sm sm:text-base">{job.title}</h3>
                        <p className="text-xs sm:text-sm" style={{ color: job.accent }}>
                          {job.company} · {job.team}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 sm:hidden">
                          {job.period} · {job.location}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground whitespace-nowrap hidden sm:block">
                        {job.period} · {job.location}
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {job.highlights.map((h, j) => (
                      <li key={j} className="text-xs sm:text-sm text-muted-foreground flex gap-2">
                        <span className="mt-0.5 sm:mt-1 shrink-0" style={{ color: job.accent }} aria-hidden="true">›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}

            {/* Earlier */}
            <motion.div
              className="glass rounded-xl p-4 sm:p-6 space-y-3 sm:ml-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-semibold text-foreground text-sm">Earlier</h3>
              {earlier.map((e) => (
                <div key={e.company} className="flex items-center gap-3">
                  <CompanyLogo src={e.logo} alt={e.company} className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    <strong>{e.role}, {e.company}</strong>. {e.description}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section aria-labelledby="side-projects-title" className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6">
          <h2 id="side-projects-title" tabIndex={-1} className="scroll-mt-6 flex items-center justify-center gap-2 text-xl sm:text-2xl font-semibold">
            <Code2 size={20} className="text-primary" aria-hidden="true" />
            Side projects
          </h2>
          <div className="columns-1 md:columns-2 gap-4">
          {sideProjects.map((project, index) => (
            <article key={project.name} className={`glass break-inside-avoid rounded-xl p-5 sm:p-6 space-y-3 mb-4 ${index === 0 ? 'min-h-64' : ''}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">{project.url ? <a href={project.url} className="underline underline-offset-4 hover:text-primary">{project.name}</a> : project.name}</h3>
                <span className="text-sm text-muted-foreground">{project.status}</span>
              </div>
              <p className="text-sm sm:text-base text-foreground leading-relaxed">{project.description}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.details}</p>
            </article>
          ))}
          </div>
        </section>


        {/* Technical Skills */}
        <ParallaxSection offset={25}>
          <section aria-label="Technical stack" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-8">
            <h2 className="flex items-center justify-center gap-2 text-2xl font-semibold">
              <Code2 size={22} className="text-primary" aria-hidden="true" />
              Technical Stack
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(skills).map(([category, items], i) => (
                <motion.div
                  key={category}
                  className="glass rounded-xl p-5 space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <h3 className="text-sm font-medium text-accent">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </ParallaxSection>

        {/* Education */}
        <ParallaxSection offset={15}>
          <section aria-label="Education" className="max-w-4xl mx-auto px-6 py-16 space-y-8">
            <h2 className="flex items-center justify-center gap-2 text-2xl font-semibold">
              <GraduationCap size={22} className="text-primary" aria-hidden="true" />
              Education
            </h2>
            <motion.div
              className="glass rounded-xl p-6 text-center glow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-medium text-lg">{education.degree}</p>
              <p className="text-muted-foreground mt-1">{education.school} · {education.period}</p>
            </motion.div>
          </section>
        </ParallaxSection>

        {/* Contact */}
        <ParallaxSection offset={10}>
          <section aria-label="Contact" className="max-w-3xl mx-auto px-6 py-16 sm:py-24 text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold">Let's build something</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Open to senior and lead engineering roles and high-impact collaborations.
              The fastest way to reach me is email.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <a
                href={`mailto:${identity.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
              >
                <Mail size={16} aria-hidden="true" />
                {identity.email}
              </a>
              <a
                href={identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg glass text-foreground text-sm font-medium glow-hover transition-all"
                aria-label="LinkedIn profile (opens in new tab)"
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
            </div>
          </section>
        </ParallaxSection>
      </div>
    </MotionConfig>
  );
}
