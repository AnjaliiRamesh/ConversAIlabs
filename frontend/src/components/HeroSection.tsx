import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import { heroImages } from "../data";

export default function HeroSection() {
  return (
    <section id="hero" className="relative">
      <Swiper modules={[Autoplay, EffectFade, Navigation]} autoplay={{ delay: 3500 }} effect="fade" navigation loop className="h-[78vh] min-h-[500px]">
        {heroImages.map((img) => (
          <SwiperSlide key={img}>
            <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to right, rgba(9,9,11,0.85), rgba(24,24,27,0.45)), url(${img})` }} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="pointer-events-none absolute inset-0 flex items-center">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Building the Future with Precision
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15 }} className="mt-5 max-w-2xl text-base text-zinc-200 md:text-xl">
            Trusted construction partner for high-performance infrastructure, premium residences, and modern commercial spaces.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="pointer-events-auto mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-md bg-orange-500 px-6 py-3 font-bold text-zinc-950 transition hover:bg-orange-400">View Projects</a>
            <a href="#contact" className="rounded-md border border-zinc-200 px-6 py-3 font-bold transition hover:bg-zinc-100 hover:text-zinc-900">Contact Us</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
