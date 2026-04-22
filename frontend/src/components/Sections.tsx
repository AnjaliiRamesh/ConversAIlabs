import { motion } from "framer-motion";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaPhoneAlt } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { projects, services, testimonials } from "../data";

export function AboutSection() {
  return (
    <motion.section id="about" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid gap-10 md:grid-cols-2 md:items-center">
      <div>
        <p className="section-label">About Us</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Engineering Excellence Since 2005</h2>
        <p className="mt-4 text-zinc-300">BuildCraft Constructions delivers safe, sustainable, and high-value projects for residential, commercial, and infrastructure clients.</p>
        <div className="mt-8 grid grid-cols-3 gap-4">
          <Stat value="20+" label="Years Experience" />
          <Stat value="340+" label="Projects Delivered" />
          <Stat value="98%" label="Client Satisfaction" />
        </div>
      </div>
      <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80" alt="Construction team at site" className="h-[420px] w-full rounded-xl object-cover shadow-2xl shadow-black/40" loading="lazy" />
    </motion.section>
  );
}

export function ServicesSection() {
  return (
    <section id="services">
      <p className="section-label">Services</p>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">Integrated Construction Solutions</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <motion.article key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.3 }} className="rounded-xl border border-white/10 bg-zinc-900 p-6 shadow-lg shadow-black/30">
            <service.icon className="text-3xl text-orange-400" />
            <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
            <p className="mt-3 text-sm text-zinc-300">{service.desc}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const filteredProjects = projects.filter((project) => filter === "All" || project.type === filter);
  return (
    <section id="projects">
      <p className="section-label">Projects</p>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">Portfolio of Delivered Work</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        {["All", "Residential", "Commercial", "Interior"].map((option) => (
          <button key={option} onClick={() => setFilter(option)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === option ? "bg-orange-500 text-zinc-900" : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"}`}>
            {option}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article key={project.name} className="group relative overflow-hidden rounded-xl">
            <img src={project.image} alt={project.name} className="h-72 w-full object-cover transition duration-500 group-hover:scale-110" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div className="absolute bottom-0 w-full p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300">{project.type}</p>
              <h3 className="text-xl font-bold">{project.name}</h3>
              <p className="text-sm text-zinc-200">{project.location}</p>
              <button className="mt-3 rounded-md border border-white/40 px-3 py-1 text-sm transition hover:bg-white hover:text-zinc-900">View Details</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials">
      <p className="section-label">Testimonials</p>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">What Clients Say</h2>
      <Swiper modules={[Autoplay]} autoplay={{ delay: 3000 }} loop spaceBetween={20} breakpoints={{ 0: { slidesPerView: 1 }, 900: { slidesPerView: 2 } }} className="mt-8">
        {testimonials.map((item) => (
          <SwiperSlide key={item.name}>
            <div className="h-full rounded-xl border border-white/10 bg-zinc-900 p-6 shadow-lg shadow-black/30">
              <p className="text-orange-400">{Array.from({ length: item.rating }).map(() => "★").join("")}</p>
              <p className="mt-4 text-zinc-300">"{item.text}"</p>
              <p className="mt-5 font-semibold">{item.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="grid gap-8 md:grid-cols-2">
      <div>
        <p className="section-label">Contact Us</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Request a Quote</h2>
        <p className="mt-3 text-zinc-300">Discuss your next project with our team and get a tailored construction proposal.</p>
        <div className="mt-8 space-y-4 text-zinc-300">
          <p>Address: 24 Skyline Avenue, Andheri East, Mumbai</p>
          <p className="flex items-center gap-2"><FaPhoneAlt className="text-orange-400" /> +91 98765 43210</p>
          <p>Email: contact@buildcraftconstructions.com</p>
        </div>
        <iframe title="BuildCraft Office Map" src="https://maps.google.com/maps?q=mumbai%20india&t=&z=12&ie=UTF8&iwloc=&output=embed" className="mt-6 h-56 w-full rounded-xl border-0" loading="lazy" />
      </div>
      <form className="rounded-xl border border-white/10 bg-zinc-900 p-6 shadow-xl shadow-black/40">
        <div className="grid gap-4">
          <input className="input-style" type="text" placeholder="Name" required />
          <input className="input-style" type="email" placeholder="Email" required />
          <input className="input-style" type="tel" placeholder="Phone" required />
          <textarea className="input-style min-h-32" placeholder="Message" required />
          <button type="submit" className="rounded-md bg-orange-500 px-5 py-3 font-bold text-zinc-950 transition hover:bg-orange-400">Request a Quote</button>
        </div>
      </form>
    </section>
  );
}

export function FooterSection() {
  return (
    <footer className="border-t border-white/10 bg-zinc-900/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <p className="text-xl font-extrabold text-orange-400">BuildCraft</p>
          <p className="mt-3 text-sm text-zinc-300">Building resilient infrastructure with modern engineering and accountable project delivery.</p>
        </div>
        <FooterList title="Quick Links" items={["About", "Services", "Projects", "Testimonials", "Contact"]} />
        <FooterList title="Services" items={["Residential", "Commercial", "Interiors", "Engineering", "Renovation"]} />
        <div>
          <p className="font-semibold">Follow Us</p>
          <div className="mt-4 flex gap-3 text-xl">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-sm text-zinc-400">© {new Date().getFullYear()} BuildCraft Constructions. All rights reserved.</p>
    </footer>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-900 p-4 text-center">
      <p className="text-2xl font-black text-orange-400">{value}</p>
      <p className="mt-1 text-xs text-zinc-300">{label}</p>
    </div>
  );
}

function FooterList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-semibold">{title}</p>
      <ul className="mt-4 space-y-2 text-sm text-zinc-300">
        {items.map((item) => (
          <li key={item}>
            <a href="#" className="transition hover:text-orange-300">{item}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
