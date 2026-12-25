import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Dumbbell,
  Heart,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from './components/BrandLogos';
import { MagneticButton } from './components/MagneticButton';
import { ProjectSlider } from './components/ProjectSlider';
import { SpotlightCard } from './components/SpotlightCard';
import links from './data/links.json';
import profile from './data/profile.json';
import projects from './data/projects.json';
import skills from './data/skills.json';

gsap.registerPlugin(ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance choreography
      gsap.from('[data-hero-stagger]', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Continuous subtle floating animation on hero cutout portrait & badges
      gsap.to('[data-hero-float]', {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('[data-badge-float-a]', {
        y: -6,
        x: 3,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('[data-badge-float-b]', {
        y: 6,
        x: -3,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-triggered reveals for sections below the fold
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-zinc-950 bg-grid-pattern text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        {/* Sticky Glass Top Bar */}
        <header
          data-hero-stagger
          className="sticky top-4 z-40 mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-950/75 px-4 py-2.5 backdrop-blur-xl"
        >
          <a href="#top" className="flex items-center gap-3">
            <img
              src={profile.images.pro}
              alt={profile.name}
              className="h-9 w-9 rounded-xl object-cover object-top ring-1 ring-emerald-500/40"
            />
            <div className="leading-tight">
              <span className="block text-sm font-semibold text-white">
                {profile.name}
              </span>
              <span className="font-mono text-[11px] text-zinc-400">
                {profile.domain}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
            <a href="#work" className="transition hover:text-white">
              Projects
            </a>
            <a href="#capabilities" className="transition hover:text-white">
              Capabilities
            </a>
            <a href="#about" className="transition hover:text-white">
              About & Hobbies
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Open to Work
            </span>
            <MagneticButton
              href={`mailto:${links.email}`}
              className="gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
            >
              <Mail className="h-3.5 w-3.5" />
              Let&apos;s Talk
            </MagneticButton>
          </div>
        </header>

        {/* HERO SECTION (Bento Editorial + Animated Cutout Portrait) */}
        <section id="top" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Hero Copy Card */}
          <SpotlightCard highlight className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div
                  data-hero-stagger
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{profile.eyebrow}</span>
                </div>

                <h1
                  data-hero-stagger
                  className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.08]"
                >
                  {profile.headline}
                </h1>

                <p
                  data-hero-stagger
                  className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base"
                >
                  {profile.subheadline}
                </p>

                {/* Magnetic CTAs */}
                <div
                  data-hero-stagger
                  className="mt-7 flex flex-wrap items-center gap-3"
                >
                  <MagneticButton
                    href="#work"
                    className="gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
                  >
                    Explore Projects
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton
                    onClick={handleCopyEmail}
                    className="gap-2 rounded-2xl border border-zinc-700/90 bg-zinc-900/90 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Email Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-zinc-400" />
                        Copy Email
                      </>
                    )}
                  </MagneticButton>
                </div>
              </div>

              {/* 4 Compact Stat Pills */}
              <div
                data-hero-stagger
                className="mt-8 grid grid-cols-2 gap-2.5 border-t border-zinc-800/80 pt-5 sm:grid-cols-4"
              >
                {profile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-3"
                  >
                    <p className="font-mono text-lg font-bold text-emerald-400">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-zinc-500">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Right Animated Cutout Portrait Card */}
          <div
            data-hero-stagger
            className="group relative flex min-h-[450px] flex-col justify-end overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-950 lg:col-span-5"
          >
            {/* Animated Emerald Aura Behind Portrait */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(16,185,129,0.22),transparent_62%)]" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/15" />

            {/* Cutout Portrait with Gentle GSAP Levitation */}
            <img
              data-hero-float
              src={profile.images.hero}
              alt={`${profile.name} portrait`}
              className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

            {/* Top Floating Location Pill */}
            <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/75 px-3 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {profile.shortLocation}
            </div>

            {/* Floating Animated Skill Badges */}
            <div
              data-badge-float-a
              className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md"
            >
              <BrandLogo id="ghl" className="h-3.5 w-3.5" />
              CRM Expert
            </div>

            <div
              data-badge-float-b
              className="absolute right-4 top-16 z-10 inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-violet-300 backdrop-blur-md"
            >
              <BrandLogo id="ai" className="h-3.5 w-3.5" />
              Automation Expert
            </div>

            {/* Bottom Glass Identity Card */}
            <div className="relative z-10 m-4 rounded-2xl border border-white/15 bg-zinc-950/80 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-white">{profile.name}</p>
                  <p className="text-xs text-zinc-300">
                    {profile.company.role} @{' '}
                    <a
                      href={profile.company.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-400 underline-offset-2 hover:underline"
                    >
                      {profile.company.name}
                    </a>
                  </p>
                </div>
                <span className="rounded-xl border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  Nepal
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* INFINITE PLATFORM & LOGO MARQUEE */}
        <section
          data-reveal
          className="marquee-wrapper marquee-mask my-8 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/50 py-4"
        >
          <div className="animate-marquee gap-3">
            {[...skills.marquee, ...skills.marquee].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="mx-1.5 inline-flex items-center gap-2.5 rounded-xl border border-zinc-800/90 bg-zinc-950/90 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-emerald-500/40"
              >
                <BrandLogo id={item.id} className="h-5 w-5 shrink-0" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SMOOTH INTERACTIVE PROJECT SHOWCASE */}
        <section id="work" data-reveal className="my-12 scroll-mt-24">
          <ProjectSlider items={projects.items} />
        </section>

        {/* CORE CAPABILITIES BENTO (2x2 Spotlight Cards with Brand Logos) */}
        <section id="capabilities" data-reveal className="my-14 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                Stack & Strengths
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Core Capabilities
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              We can automate your website, CRM pipelines, and workflows — backed by clean WordPress, UI/UX, and AI coding agents.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skills.categories.map((category) => (
              <SpotlightCard key={category.id} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-950 shadow-inner">
                    <BrandLogo id={category.logo} className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/90 px-3 py-1.5 text-xs font-medium text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ABOUT, EXPERIENCE, HOBBIES & VISUALS BENTO */}
        <section id="about" data-reveal className="my-14 scroll-mt-24">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Background & Hobbies
            </span>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              The Person Behind the Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Professional Portrait + Experience */}
            <SpotlightCard className="p-6 md:col-span-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <img
                  src={profile.images.pro}
                  alt={`${profile.name} at work`}
                  className="h-44 w-36 shrink-0 rounded-2xl object-cover object-top ring-1 ring-zinc-700"
                />
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <Briefcase className="h-3.5 w-3.5" />
                    {profile.company.role} • {profile.company.name}
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {profile.company.summary}
                  </p>
                  <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-3">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {profile.education.degree} — {profile.education.institution}
                      </p>
                      <p className="text-[11px] text-amber-300/90">
                        {profile.education.highlight} ({profile.education.university})
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Visual Lifestyle Photo Cards */}
            <div className="grid grid-cols-2 gap-4 md:col-span-5">
              <div className="group relative h-56 overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-900 sm:h-full">
                <img
                  src={profile.images.style}
                  alt="Ashok outdoor portrait"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono text-[11px] text-zinc-200">
                  {profile.shortLocation}
                </span>
              </div>

              <div className="group relative h-56 overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-900 sm:h-full">
                <img
                  src={profile.images.active}
                  alt="Ashok paddleboarding"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono text-[11px] text-zinc-200">
                  Adventure & Fitness
                </span>
              </div>
            </div>

            {/* Hobbies Strip */}
            <SpotlightCard className="p-6 md:col-span-12">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Heart className="h-4 w-4" />
                Hobbies & Beyond Work
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {profile.hobbies.map((hobby) => (
                  <div
                    key={hobby.title}
                    className="rounded-2xl border border-zinc-800/90 bg-zinc-950/75 p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Dumbbell className="h-4 w-4 text-emerald-400" />
                      {hobby.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {hobby.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* CONTACT / CTA BENTO */}
        <section id="contact" data-reveal className="mt-12 scroll-mt-24">
          <SpotlightCard highlight className="p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  Start a Project
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  We can automate your website, CRM pipelines, and business workflows.
                </h2>
                <p className="mt-2 text-sm text-zinc-300">
                  Based in {profile.location} — available worldwide for GoHighLevel CRM, WordPress landing pages, and AI-assisted web builds.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`mailto:${links.email}`}
                  className="gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                  {links.email}
                </MagneticButton>

                {links.socials.map((social) => (
                  <MagneticButton
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="gap-2 rounded-2xl border border-zinc-700/90 bg-zinc-950/80 px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-emerald-500/40 hover:text-white"
                  >
                    <BrandLogo id={social.logo} className="h-4 w-4" />
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </MagneticButton>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </section>

        {/* CLEAN FOOTER */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 px-2 pb-4 text-xs text-zinc-500">
          <span>
            © {CURRENT_YEAR} {profile.name} • {profile.domain}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/privacy-policy" className="transition hover:text-emerald-400">
              Privacy
            </a>
            <a href="/data-deletion" className="transition hover:text-emerald-400">
              Data Deletion
            </a>
            <a href="/terms" className="transition hover:text-emerald-400">
              Terms
            </a>
            <span className="inline-flex items-center gap-1.5 text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-emerald-500/70" />
              {profile.location}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
