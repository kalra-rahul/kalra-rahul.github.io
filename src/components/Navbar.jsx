import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "../data";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    let offsets = [];
    let raf = 0;

    const measure = () => {
      offsets = links.map((link) => {
        const el = document.getElementById(link.id);
        return { id: link.id, top: el ? el.offsetTop : 0 };
      });
    };

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      let current = "home";
      for (const o of offsets) {
        if (o.top <= y + 120) current = o.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    update();
    const settle = setTimeout(measure, 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink-900/80 py-3 backdrop-blur-xl"
          : "border-b border-transparent py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <button
          onClick={() => go("home")}
          className="group flex items-center gap-3"
          aria-label="Rahul Kalra — home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-gradient font-display text-sm font-extrabold text-white shadow-glow">
            RK
          </span>
          <span className="text-left leading-tight">
            <span className="block font-display text-sm font-semibold text-white sm:text-base">
              Rahul Kalra
            </span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Full-Stack Dev
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={`relative rounded-lg px-4 py-2 text-sm font-medium transition ${
                active === link.id
                  ? "text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {link.label}
              {active === link.id && (
                <span className="absolute inset-x-3 -bottom-0.5 h-px bg-accent-gradient" />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-slate-400 transition hover:text-white"
          >
            GitHub
          </a>
          <button onClick={() => go("contact")} className="btn-primary !px-4 !py-2.5">
            Let's Talk <ArrowUpRight size={16} />
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-x mt-3 flex flex-col gap-1 rounded-2xl border border-white/10 bg-ink-800/95 p-3 backdrop-blur-xl">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={`rounded-lg px-4 py-2.5 text-left text-sm font-medium transition ${
                active === link.id
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button onClick={() => go("contact")} className="btn-primary mt-2">
            Let's Talk <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
