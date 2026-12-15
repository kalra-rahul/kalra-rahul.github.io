import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote, Star } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../data";

const initials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

const Testimonials = () => {
  return (
    <section id="testimonials" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by the people"
          highlight="I build for"
          description="Real feedback from founders, teams and clients I've had the pleasure of working with."
        />

        <div className="mt-14">
          <Swiper
            modules={[Pagination, Autoplay]}
            loop
            speed={700}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            spaceBetween={24}
            pagination={{ clickable: true }}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <div className="card flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <Quote size={26} className="text-accent/40" />
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">"{t.quote}"</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-gradient font-display text-sm font-bold text-white">
                      {initials(t.name)}
                    </span>
                    <div>
                      <div className="font-display text-sm font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-slate-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
