import { Sparkle } from "lucide-react";
import { marqueeItems } from "../data";

const Marquee = () => {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative border-y border-white/10 bg-white/[0.02] py-5">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-8 pr-8">
          {items.map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-8">
              <span className="font-display text-sm font-medium uppercase tracking-[0.15em] text-slate-400">
                {item}
              </span>
              <Sparkle size={14} className="text-accent-light/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
