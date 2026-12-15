import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { profile } from "../data";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

const Footer = () => {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="border-t border-white/10 bg-ink-950/60">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <button onClick={() => go("home")} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-gradient font-display text-sm font-extrabold text-white">
              RK
            </span>
            <span className="font-display text-lg font-semibold text-white">Rahul Kalra</span>
          </button>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Full-stack developer building fast, scalable and beautiful web products.
            Available for freelance and full-time opportunities.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:text-white" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:text-white" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${profile.email}`} className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:text-white" aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Explore</h4>
          <ul className="mt-4 space-y-2">
            {links.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="text-sm text-slate-400 transition hover:text-white">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>
              <a href={`mailto:${profile.email}`} className="transition hover:text-white">
                {profile.email}
              </a>
            </li>
            <li>{profile.location} · Remote</li>
            <li className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Available for work
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Rahul Kalra. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart size={12} className="text-accent-pink" /> using React, Tailwind & Vite
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
