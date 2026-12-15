import { CheckCircle2, Globe2, Code2, Sparkles, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const highlights = [
  { icon: Globe2, text: "Based in India, delivering to clients worldwide" },
  { icon: Code2, text: "Full-Stack MERN + Java / Spring Boot expertise" },
  { icon: Sparkles, text: "WordPress, SEO & performance for businesses" },
  { icon: CheckCircle2, text: "Clear communication & on-time delivery" },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="About Me"
              title="Turning ideas into"
              highlight="polished products."
              description="I'm a full-stack developer who cares as much about how things look and feel as how they work under the hood."
            />

            <p className="mt-6 max-w-xl text-slate-400">
              For the past few years I've helped startups, agencies and founders ship
              fast, reliable web applications. From MERN dashboards and e-commerce
              storefronts to WordPress business sites, I handle the full journey —
              design, build, and everything needed to launch with confidence.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <Icon size={18} className="mt-0.5 shrink-0 text-accent-light" />
                  <span className="text-sm text-slate-300">{text}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-ghost mt-8"
            >
              See my work <ArrowRight size={16} />
            </button>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent-gradient opacity-10 blur-3xl" />

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800/80 shadow-card backdrop-blur-xl">
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-3 font-mono text-xs text-slate-500">about-me.js</span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-slate-300">
<span className="text-accent-pink">const</span> <span className="text-sky-300">rahul</span> <span className="text-slate-400">=</span> {"{"}
{"\n"}  <span className="text-emerald-300">role</span>: <span className="text-amber-200">"Full-Stack Developer"</span>,
{"\n"}  <span className="text-emerald-300">stack</span>: [<span className="text-amber-200">"React"</span>, <span className="text-amber-200">"Node"</span>, <span className="text-amber-200">"MongoDB"</span>],
{"\n"}  <span className="text-emerald-300">also</span>: [<span className="text-amber-200">"Java"</span>, <span className="text-amber-200">"Spring Boot"</span>, <span className="text-amber-200">"WordPress"</span>],
{"\n"}  <span className="text-emerald-300">focus</span>: <span className="text-amber-200">"Clean code & great UX"</span>,
{"\n"}  <span className="text-emerald-300">available</span>: <span className="text-fuchsia-300">true</span>,
{"\n"}{"}"};
              </pre>
            </div>

            <div className="absolute -bottom-6 -right-3 rounded-2xl border border-white/10 bg-ink-800/90 px-5 py-4 shadow-card backdrop-blur-xl animate-float">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <CheckCircle2 size={20} />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">Open to work</div>
                  <div className="text-[11px] text-slate-400">Freelance & full-time</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
