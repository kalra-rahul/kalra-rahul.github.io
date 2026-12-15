import { Code2, Store, Sparkles, Rocket, Check, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { serviceItems } from "../data";

const icons = { code: Code2, store: Store, sparkles: Sparkles, rocket: Rocket };

const Services = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="What I Do"
          title="Services built to"
          highlight="grow your business"
          description="Whether you're a founder launching a product or a business needing a sharper online presence — here's how I can help."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceItems.map((service, i) => {
            const Icon = icons[service.icon] || Code2;
            return (
              <Reveal key={service.title} delay={i * 80} className="card card-hover group relative overflow-hidden p-6">
                <div className="absolute inset-x-0 -top-px h-px bg-accent-gradient opacity-0 transition group-hover:opacity-100" />
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-accent-light transition group-hover:bg-accent/20">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check size={13} className="text-emerald-400" /> {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={80} className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 bg-accent-gradient p-[1px]">
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl bg-ink-800/95 px-6 py-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Have a project in mind?
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Let's turn it into something people love to use. I reply within a day.
              </p>
            </div>
            <button onClick={() => scrollTo("contact")} className="btn-primary shrink-0">
              Start a project <ArrowRight size={17} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
