import { useState } from "react";
import { Mail, MapPin, Clock, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "../data";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-accent-light/60 focus:ring-2 focus:ring-accent/30";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\nEmail: ${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Get In Touch"
              title="Let's build something"
              highlight="great together."
              description="Have a project, a role or just an idea? I'm always open to a good conversation — and I reply fast."
            />

            <div className="mt-8 space-y-3">
              <a href={`mailto:${profile.email}`} className="card card-hover flex items-center gap-4 p-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-light">
                  <Mail size={19} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide text-slate-500">Email</div>
                  <div className="text-sm font-medium text-white">{profile.email}</div>
                </div>
              </a>
              <div className="card flex items-center gap-4 p-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-pink/15 text-accent-pink">
                  <MapPin size={19} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide text-slate-500">Location</div>
                  <div className="text-sm font-medium text-white">{profile.location} · Remote worldwide</div>
                </div>
              </div>
              <div className="card flex items-center gap-4 p-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <Clock size={19} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide text-slate-500">Availability</div>
                  <div className="text-sm font-medium text-white">{profile.availability}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2.5">
                <Github size={16} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2.5">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={handleSubmit} className="card relative overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
              <h3 className="font-display text-xl font-semibold text-white">Send me a message</h3>
              <p className="mt-1 text-sm text-slate-400">Tell me a little about your project.</p>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-400">
                      Your name
                    </label>
                    <input id="name" name="name" value={form.name} onChange={update} required placeholder="Jane Doe" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-400">
                      Email
                    </label>
                    <input id="email" name="email" type="email" value={form.email} onChange={update} required placeholder="jane@company.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-400">
                    Project details
                  </label>
                  <textarea id="message" name="message" rows={5} value={form.message} onChange={update} required placeholder="What are you building, and how can I help?" className={inputClass} />
                </div>

                <button type="submit" className="btn-primary w-full">
                  {sent ? (
                    <>
                      <CheckCircle2 size={17} /> Opening your mail app…
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send message
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-slate-500">
                  Or email me directly at{" "}
                  <a href={`mailto:${profile.email}`} className="text-accent-light hover:underline">
                    {profile.email}
                  </a>
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
