import { useEffect, useState } from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Star,
  Briefcase,
  Sparkles,
  ArrowDown,
  MapPin,
} from "lucide-react";
import hero from "../assets/Hero.png";
import { profile, stats } from "../data";

const TypingRoles = ({ roles }) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index % roles.length];
    const speed = deleting ? 45 : 85;

    if (!deleting && text === current) {
      const hold = setTimeout(() => setDeleting(true), 1400);
      return () => clearTimeout(hold);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
      return;
    }

    const timer = setTimeout(() => {
      setText((t) =>
        deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
      );
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, index, roles]);

  return (
    <span className="gradient-text">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent-pink align-middle" style={{ height: "0.9em" }} />
    </span>
  );
};

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0 grid-lines" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/20 blur-[80px]" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-accent-pink/15 blur-[90px]" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <span className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="gradient-text">Rahul Kalra</span>.
          </h1>
          <div className="mt-2 flex h-[1.6em] items-center overflow-hidden font-display text-xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            <span className="whitespace-nowrap">
              <TypingRoles roles={profile.roles} />
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button onClick={() => scrollTo("work")} className="btn-primary">
              View My Work <ArrowRight size={17} />
            </button>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn-ghost">
              <Download size={17} /> Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-slate-400 transition hover:text-white" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 transition hover:text-white" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${profile.email}`} className="text-slate-400 transition hover:text-white" aria-label="Email">
              <Mail size={20} />
            </a>
            <span className="h-4 w-px bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin size={15} /> {profile.location}
            </span>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3">
                <div className="font-display text-2xl font-bold text-white">{s.value}</div>
                <div className="text-[11px] leading-tight text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms]">
          <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-accent-gradient opacity-20 blur-xl" />
          <div className="absolute -right-4 -top-4 -z-10 h-24 w-24 animate-spin-slow rounded-full border border-dashed border-white/20" />

          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/20 bg-gradient-to-br from-rose-100 via-amber-100 to-orange-200 p-2 shadow-card">
            <div className="relative overflow-hidden rounded-[1.85rem] bg-gradient-to-br from-white via-rose-50 to-amber-100">
              <img
                src={hero}
                alt="Rahul Kalra"
                decoding="async"
                className="portrait-blend h-[26rem] w-full object-cover object-top sm:h-[30rem]"
              />
            </div>
          </div>

          <div className="absolute -left-5 top-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800 px-4 py-3 shadow-card animate-float">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/20 text-accent-light">
              <Briefcase size={17} />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-white">3+ Years</div>
              <div className="text-[11px] text-slate-400">Experience</div>
            </div>
          </div>

          <div className="absolute -right-4 top-1/2 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800 px-4 py-3 shadow-card animate-float-slow">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-pink/20 text-accent-pink">
              <Sparkles size={17} />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-white">25+</div>
              <div className="text-[11px] text-slate-400">Projects</div>
            </div>
          </div>

          <div className="absolute -bottom-4 left-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-800 px-4 py-3 shadow-card">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span className="text-xs font-medium text-white">Rated by clients</span>
          </div>
        </div>
      </div>

      <div className="container-x relative mt-16 hidden justify-center md:flex">
        <button
          onClick={() => scrollTo("about")}
          className="group inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 transition hover:text-slate-300"
        >
          Scroll to explore
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 group-hover:animate-bounce">
            <ArrowDown size={15} />
          </span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
