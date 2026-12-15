import { useEffect, useRef, useState } from "react";
import { LayoutDashboard, Server, Database, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups, proficiency } from "../data";

const icons = { layout: LayoutDashboard, server: Server, database: Database, wrench: Wrench };

const SkillBar = ({ label, value, delay }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-200">{label}</span>
        <span className="font-display font-semibold text-slate-400">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-accent-gradient transition-[width] duration-1000 ease-out"
          style={{ width: shown ? `${value}%` : "0%", transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="The tools I use to"
          highlight="ship great things"
          description="A modern, battle-tested toolkit — chosen to build products that are fast, maintainable and a joy to use."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon] || Wrench;
            return (
              <Reveal key={group.title} delay={i * 80} className="card card-hover p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-light">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="card mt-6 grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <h3 className="font-display text-xl font-semibold text-white">Core proficiency</h3>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              Years of hands-on building across the stack — from pixel-perfect UI to
              resilient APIs and databases.
            </p>
          </div>
          <div className="space-y-5">
            {proficiency.map((item, i) => (
              <SkillBar key={item.label} label={item.label} value={item.value} delay={i * 120} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
