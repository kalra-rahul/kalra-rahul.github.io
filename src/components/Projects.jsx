import { useMemo, useState } from "react";
import { ExternalLink, Github, ArrowUpRight, Code2, Layers } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "../data";

const GradientCover = ({ project }) => (
  <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}>
    <div className="absolute inset-0 opacity-30 grid-lines" />
    <div className="relative flex flex-col items-center gap-3 text-white">
      <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/30 bg-white/10 backdrop-blur">
        <Layers size={30} />
      </span>
      <span className="font-display text-lg font-semibold">{project.title}</span>
      <span className="text-xs uppercase tracking-[0.2em] text-white/70">{project.category}</span>
    </div>
  </div>
);

const ProjectCard = ({ project }) => (
  <article className="card card-hover group flex flex-col overflow-hidden">
    <div className="relative aspect-[16/10] overflow-hidden">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
        />
      ) : (
        <GradientCover project={project} />
      )}

      <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-ink-950/80 px-3 py-1 text-[11px] font-medium text-white">
        {project.category}
      </span>
      {project.openSource && (
        <span className="absolute right-3 top-3 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
          Open Source
        </span>
      )}

      <div className="absolute inset-0 flex items-center justify-center gap-3 bg-ink-950/70 opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="btn-primary !px-4 !py-2.5 !text-xs"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost !px-4 !py-2.5 !text-xs"
          >
            <Github size={14} /> Code
          </a>
        )}
      </div>
    </div>

    <div className="flex flex-1 flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="text-slate-500 transition hover:text-white"
            aria-label={`Open ${project.title}`}
          >
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="chip !py-0.5 text-[11px]">
            {tag}
          </span>
        ))}
      </div>
      {project.credit && (
        <p className="mt-3 text-[11px] text-slate-500">{project.credit}</p>
      )}
    </div>
  </article>
);

const Projects = () => {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="section">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Selected Work"
            title="Projects I'm"
            highlight="proud of."
            description="A mix of full-stack products, client builds and frontend experiments — every one crafted with care."
          />
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-ghost shrink-0"
          >
            <Code2 size={16} /> Start your project
          </button>
        </div>

        <Reveal className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === cat
                  ? "bg-accent-gradient text-white shadow-glow"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
