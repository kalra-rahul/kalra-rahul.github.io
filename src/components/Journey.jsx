import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { journey } from "../data";

const Journey = () => {
  return (
    <section id="journey" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="My Journey"
          title="From first line of code to"
          highlight="full-stack products"
          description="A quick look at how I got here — and where I'm heading next."
        />

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent via-accent-violet to-transparent md:left-0 md:top-5 md:h-px md:w-full md:bg-gradient-to-r" />

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {journey.map((item, i) => (
              <Reveal key={item.year} delay={i * 100} className="relative pl-12 md:pl-0 md:pt-3">
                <span className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-ink-800 md:-top-3.5">
                  <span className="h-3 w-3 rounded-full bg-accent-gradient shadow-glow" />
                </span>
                <div className="card card-hover p-5">
                  <span className="font-display text-sm font-bold text-accent-light">{item.year}</span>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
