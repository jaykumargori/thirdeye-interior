"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  CircuitBoard,
  Command,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  WandSparkles,
  Sun,
  X
} from "lucide-react";
import { useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Motion, fadeUp, stagger } from "./Motion";
import { advantages, blogs, heroImage, projects, roomJourney, services } from "./site-data";

const filters = ["All", "Home", "Office", "Luxury", "Kitchen"];
const stats = [
  ["120+", "Projects completed"],
  ["95+", "Happy clients"],
  ["9", "Years refining spaces"]
];
const process = ["Consultation", "Concept Design", "3D Visualization", "Execution", "Final Handover"];
const testimonials = [
  ["Ananya Mehta", "Gurugram", "ThirdEye understood our lifestyle first, then created a home that feels calm, premium, and practical."],
  ["Rohit Iyer", "Bengaluru", "The 3D previews gave us confidence, and the final result matched the mood boards beautifully."],
  ["Neha Shah", "Mumbai", "Transparent budgets, refined taste, and a site team that actually cared about details."]
];

function RoomImageLayer({
  room,
  index,
  progress
}: {
  room: (typeof roomJourney)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / roomJourney.length;
  const mid = (index + 0.5) / roomJourney.length;
  const end = (index + 1) / roomJourney.length;
  const opacity = useTransform(progress, [Math.max(0, start - 0.08), mid, Math.min(1, end + 0.08)], [0, 1, 0]);
  const scale = useTransform(progress, [start, end], [1.08, 1]);
  const x = useTransform(progress, [start, end], [index % 2 ? 48 : -48, 0]);

  return (
    <Motion.div style={{ opacity, scale, x }} className="absolute inset-0">
      <Image src={room.image} alt={`${room.name} interior concept`} fill className="object-cover" sizes="100vw" />
    </Motion.div>
  );
}

function RoomStoryCard({
  room,
  index,
  progress
}: {
  room: (typeof roomJourney)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / roomJourney.length;
  const end = (index + 1) / roomJourney.length;
  const opacity = useTransform(progress, [Math.max(0, start - 0.04), start + 0.06, end - 0.06, Math.min(1, end + 0.04)], [0.28, 1, 1, 0.28]);
  const y = useTransform(progress, [start, end], [24, -12]);

  return (
    <Motion.article style={{ opacity, y }} className="glass premium-border magnetic-card rounded-[2rem] p-5 md:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.34em] text-gold">0{index + 1} / {room.name}</p>
          <h3 className="mt-2 font-serif text-3xl md:text-4xl">{room.title}</h3>
          <p className="mt-2 text-sm uppercase tracking-[0.18em] text-ivory/58">{room.label}</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-ink/55 p-4 text-sm text-ivory/70 md:w-64">
          <div className="scanline absolute inset-x-0 top-0 h-full opacity-35" />
          <p className="relative mb-3 flex items-center gap-2 font-bold text-gold"><Sparkles size={16} /> AI layer</p>
          <span className="relative">
          {room.prompt}
          </span>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {room.specs.map((spec) => (
          <span key={spec} className="rounded-full border border-ivory/10 bg-ivory/10 px-3 py-2 text-xs text-ivory/74">{spec}</span>
        ))}
      </div>
    </Motion.article>
  );
}

function RoomJourney() {
  const targetRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const progressRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section ref={targetRef} id="journey" className="relative min-h-[430vh] bg-ink text-ivory">
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden room-grid">
        <Motion.div style={{ rotate: progressRotate }} className="pointer-events-none absolute right-[-12rem] top-[-12rem] z-[1] h-[32rem] w-[32rem] rounded-full border border-gold/20" />
        <div className="aurora-sheen pointer-events-none absolute inset-0 z-[1]" />
        <div className="absolute inset-0">
          {roomJourney.map((room, index) => {
            return <RoomImageLayer key={room.name} room={room} index={index} progress={scrollYProgress} />;
          })}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(199,163,91,.22),transparent_28rem),linear-gradient(90deg,rgba(16,16,15,.92),rgba(16,16,15,.48),rgba(16,16,15,.84))]" />
          <div className="scanline absolute inset-x-0 top-0 h-1/2 opacity-60" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-5 py-24 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-ivory/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-gold backdrop-blur">
              <CircuitBoard size={15} /> Scroll intelligence
            </p>
            <h2 className="text-balance font-serif text-5xl leading-none md:text-7xl">Walk the project before it exists.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/70">The page now behaves like an AI-guided interior walkthrough. As you scroll, ThirdEye moves through Hall, Kitchen, Bedroom and Work zones with labels, mood logic and material intent aligned to each room.</p>

            <div className="mt-10 h-1 overflow-hidden rounded-full bg-ivory/15">
              <Motion.div style={{ width: progressWidth }} className="h-full bg-gold" />
            </div>
            <div className="mt-5 grid grid-cols-4 gap-2 rounded-[1.5rem] border border-ivory/10 bg-ink/35 p-2 backdrop-blur">
              {roomJourney.map((room, index) => (
                <a key={room.name} href="#journey" className="group relative overflow-hidden rounded-2xl border border-ivory/10 bg-ivory/[0.06] px-3 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-ivory/70 transition hover:text-gold">
                  <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition group-hover:scale-x-100" />
                  <span className="block text-[10px] text-gold/70">0{index + 1}</span>
                  {room.name}
                </a>
              ))}
            </div>
            <div className="premium-border mt-5 rounded-[1.75rem] bg-ivory/[0.08] p-4 backdrop-blur">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold"><Command size={15} /> Claude-style design brief</p>
              <p className="text-sm leading-7 text-ivory/68">Warm, calm, highly contextual UI: fewer loud decorations, more intelligent surfaces, generous spacing, and motion that explains the room-to-room transformation.</p>
            </div>
          </div>

          <div className="grid gap-5">
            {roomJourney.map((room, index) => {
              return <RoomStoryCard key={room.name} room={room} index={index} progress={scrollYProgress} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.36em] text-copper">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-tight text-ink dark:text-ivory md:text-6xl">{title}</h2>
      {text ? <p className="mt-5 text-base leading-8 text-charcoal/70 dark:text-ivory/70">{text}</p> : null}
    </Motion.div>
  );
}

function CountUp({ value }: { value: string }) {
  const number = Number(value.replace(/\D/g, ""));
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      setCount(Math.round((number * frame) / 36));
      if (frame >= 36) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [number]);

  return <span>{count}{value.includes("+") ? "+" : ""}</span>;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "All" || project.category === activeFilter || project.type === activeFilter),
    [activeFilter]
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      setPointer({
        x: Math.round((event.clientX / window.innerWidth) * 100),
        y: Math.round((event.clientY / window.innerHeight) * 100)
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "InteriorDesignBusiness",
    name: "ThirdEye Interior",
    areaServed: "India",
    telephone: "+91 98765 43210",
    email: "hello@thirdeyeinterior.in",
    address: "India",
    url: "https://thirdeyeinterior.in",
    sameAs: ["https://www.instagram.com/"]
  };

  return (
    <main
      className="min-h-screen overflow-hidden bg-ivory bg-grain text-ink transition-colors duration-500 dark:bg-ink dark:text-ivory"
      style={{
        backgroundImage: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(199, 163, 91, 0.14), transparent 18rem)`
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {loading ? (
        <Motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] grid place-items-center bg-ink text-ivory">
          <Motion.div animate={{ scale: [0.92, 1.04, 1], opacity: [0.6, 1, 1] }} transition={{ duration: 1, repeat: Infinity }} className="text-center">
            <p className="font-serif text-4xl">ThirdEye</p>
            <p className="mt-2 text-xs uppercase tracking-[0.5em] text-gold">Interior</p>
          </Motion.div>
        </Motion.div>
      ) : null}

      <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
        <nav className="glass premium-border mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3">
          <Link href="#home" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-bold text-gold dark:bg-ivory dark:text-ink">TE</span>
            <span className="font-serif text-xl">ThirdEye Interior</span>
          </Link>
          <div className="hidden items-center gap-7 text-sm font-medium lg:flex">
            {["Journey", "About", "Services", "Projects", "Process", "Contact"].map((item) => (
              <Link key={item} href={`#${item.toLowerCase()}`} className="text-charcoal/70 transition hover:text-copper dark:text-ivory/70">
                {item}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button aria-label="Toggle theme" onClick={() => setDark(!dark)} className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 transition hover:bg-gold/15">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link href="#contact" className="hidden rounded-full bg-gold px-5 py-3 text-sm font-bold text-ink transition hover:scale-105 md:inline-flex">
              Book Consultation
            </Link>
            <button aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 lg:hidden">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        {menuOpen ? (
          <div className="glass mx-auto mt-3 grid max-w-7xl gap-2 rounded-3xl p-4 lg:hidden">
            {["Journey", "About", "Services", "Projects", "Process", "Contact"].map((item) => (
              <Link key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`} className="rounded-2xl px-4 py-3 text-sm hover:bg-gold/15">
                {item}
              </Link>
            ))}
          </div>
        ) : null}
      </header>

      <section id="home" className="relative min-h-screen">
        <Image src={heroImage} alt="Luxury Indian home interior by ThirdEye Interior" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/62 to-transparent" />
        <div className="absolute left-1/2 top-24 hidden h-[68vh] w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent lg:block" />
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="glass premium-border absolute bottom-10 right-5 z-10 hidden max-w-sm rounded-[2rem] p-5 text-ivory lg:block"
        >
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-gold"><Sparkles size={15} /> AI design pulse</p>
          <div className="grid gap-3 text-sm text-ivory/72">
            <p className="flex justify-between border-b border-ivory/10 pb-2"><span>Light balance</span><strong className="text-gold">92%</strong></p>
            <p className="flex justify-between border-b border-ivory/10 pb-2"><span>Storage fit</span><strong className="text-gold">88%</strong></p>
            <p className="flex justify-between"><span>Luxury efficiency</span><strong className="text-gold">High</strong></p>
          </div>
        </Motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory dark:from-ink" />
        <Motion.div initial="hidden" animate="show" variants={stagger} className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pt-28">
          <Motion.div variants={fadeUp} className="mb-6 flex w-fit items-center gap-2 rounded-full border border-ivory/20 bg-ivory/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-ivory/80 backdrop-blur">
            <Bot size={15} className="text-gold" /> Spatial AI studio
          </Motion.div>
          <Motion.p variants={fadeUp} className="mb-5 text-xs font-semibold uppercase tracking-[0.48em] text-gold">2026 AI-assisted luxury interiors for India</Motion.p>
          <Motion.h1 variants={fadeUp} className="text-balance max-w-5xl font-serif text-5xl leading-none text-ivory md:text-8xl">Transforming Spaces into Intelligent Experiences</Motion.h1>
          <Motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-ivory/78">ThirdEye Interior combines quiet luxury, Indian material warmth, and AI-guided planning so every hall, kitchen, bedroom and workspace feels intentional before execution begins.</Motion.p>
          <Motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href="#journey" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-ink transition hover:scale-[1.03]">
              Start Scroll Walkthrough <ArrowRight className="transition group-hover:translate-x-1" size={18} />
            </Link>
            <Link href="#contact" className="inline-flex items-center justify-center rounded-full border border-ivory/35 px-7 py-4 font-bold text-ivory backdrop-blur transition hover:bg-ivory hover:text-ink">
              Get Free Consultation
            </Link>
          </Motion.div>
        </Motion.div>
      </section>

      <RoomJourney />

      <section id="about" className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="reveal-mask premium-border relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
            <Image src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1000&q=80" alt="Elegant living space" fill className="object-cover transition duration-700 hover:scale-105" sizes="(max-width: 1024px) 100vw, 45vw" />
            <Motion.div initial={{ x: "-120%" }} whileInView={{ x: "120%" }} transition={{ duration: 1.2, ease: "easeInOut" }} viewport={{ once: true }} className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-ivory/35 to-transparent" />
          </Motion.div>
          <Motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:pl-8">
            <Motion.p variants={fadeUp} className="mb-3 text-xs font-semibold uppercase tracking-[0.36em] text-copper">The Third Eye</Motion.p>
            <Motion.h2 variants={fadeUp} className="font-serif text-4xl leading-tight md:text-6xl">Design with vision beyond the visible.</Motion.h2>
            <Motion.p variants={fadeUp} className="mt-6 text-lg leading-9 text-charcoal/72 dark:text-ivory/72">ThirdEye Interior was built on a simple belief: a beautiful room is only the beginning. We look deeper into rhythm, light, storage, rituals, vastu sensitivity, and the emotions a space should hold.</Motion.p>
            <Motion.blockquote variants={fadeUp} className="mt-7 border-l-2 border-gold pl-5 font-serif text-2xl text-copper">“Our founder-led studio combines artistic instinct with site discipline, so the final handover feels as good as the first concept.”</Motion.blockquote>
            <Motion.div variants={stagger} className="mt-9 grid grid-cols-3 gap-3">
              {stats.map(([value, label]) => (
                <Motion.div variants={fadeUp} key={label} className="glass premium-border rounded-3xl p-5 text-center">
                  <p className="font-serif text-3xl text-copper"><CountUp value={value} /></p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-charcoal/60 dark:text-ivory/60">{label}</p>
                </Motion.div>
              ))}
            </Motion.div>
          </Motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <SectionTitle
          eyebrow="Design intelligence"
          title="Not just premium visuals. A smarter design engine."
          text="Inspired by 2026 AI-native interfaces, the studio experience now shows how decisions are generated, scored and refined before site work begins."
        />
        <Motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-5 lg:grid-cols-4">
          {[
            ["Lifestyle Graph", "Maps family routines, hosting style, privacy needs and work-from-home patterns.", "97 signals"],
            ["Material AI", "Shortlists climate-smart finishes across budget, durability, maintenance and luxury feel.", "4 palettes"],
            ["Light Studio", "Simulates ambient, task and accent layers for Indian evenings and hot afternoons.", "3 moods"],
            ["Budget Lens", "Finds where to spend and where to save without losing the premium impression.", "Live plan"]
          ].map(([title, text, metric], index) => (
            <Motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -8, rotateX: 2 }}
              className={`relative overflow-hidden rounded-[2rem] border border-gold/20 bg-white/65 p-6 shadow-soft dark:bg-white/5 ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
            >
              <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-gold/15" />
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-copper">AI module</p>
              <h3 className="mt-4 font-serif text-3xl">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-charcoal/68 dark:text-ivory/68">{text}</p>
              <p className="mt-8 font-serif text-5xl text-gold">{metric}</p>
            </Motion.article>
          ))}
        </Motion.div>
      </section>

      <section id="services" className="px-5 py-20">
        <SectionTitle eyebrow="Services" title="Complete interior design for refined living." text="From first sketches to final styling, our team shapes every layer with restraint, warmth, and technical clarity." />
        <Motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Motion.article variants={fadeUp} key={service.title} className="magnetic-card group rounded-[1.75rem] border border-gold/20 bg-white/55 p-6 shadow-soft transition hover:shadow-glow dark:bg-white/5">
                <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-ink text-gold transition group-hover:bg-gold group-hover:text-ink dark:bg-ivory dark:text-ink">
                  <Icon size={25} />
                </div>
                <h3 className="font-serif text-2xl">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-charcoal/68 dark:text-ivory/68">{service.text}</p>
              </Motion.article>
            );
          })}
        </Motion.div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-5 py-24">
        <SectionTitle eyebrow="Portfolio" title="Projects shaped with texture, light, and intent." />
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button key={filter} onClick={() => setActiveFilter(filter)} className={`rounded-full border px-5 py-2 text-sm transition ${activeFilter === filter ? "border-gold bg-gold text-ink" : "border-gold/25 hover:bg-gold/10"}`}>
              {filter}
            </button>
          ))}
        </div>
        <Motion.div layout className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {visibleProjects.map((project, index) => (
            <Motion.article layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} key={project.slug} className="magnetic-card group mb-5 break-inside-avoid overflow-hidden rounded-[1.75rem] bg-white/55 shadow-soft dark:bg-white/5">
              <Link href={`/projects/${project.slug}`} className="block">
                <div className={`relative ${index % 2 ? "h-[430px]" : "h-[330px]"} overflow-hidden`}>
                  <Image src={project.image} alt={project.title} fill className="object-cover transition duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                    <div className="scanline absolute inset-x-0 top-0 h-full" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <p className="text-xs uppercase tracking-[0.3em] text-gold">{project.location}</p>
                    <h3 className="mt-2 font-serif text-3xl">{project.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-ivory/30 px-4 py-2 text-sm opacity-0 transition group-hover:opacity-100">
                      View Details <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            </Motion.article>
          ))}
        </Motion.div>
      </section>

      <section className="bg-charcoal px-5 py-24 text-ivory">
        <SectionTitle eyebrow="Why choose us" title="A luxury studio mindset with practical Indian execution." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => {
            const Icon = item.icon;
            return (
              <Motion.div key={item.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="magnetic-card premium-border rounded-[1.75rem] border border-ivory/10 bg-ivory/[0.04] p-6">
                <Icon className="text-gold" size={28} />
                <h3 className="mt-6 font-serif text-2xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ivory/65">{item.text}</p>
              </Motion.div>
            );
          })}
        </div>
      </section>

      <section id="process" className="px-5 py-24">
        <SectionTitle eyebrow="Process" title="A clear path from first call to final handover." />
        <div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto pb-5">
          {process.map((step, index) => (
            <Motion.div key={step} initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="magnetic-card min-w-[260px] rounded-[1.75rem] border border-gold/20 bg-white/60 p-6 dark:bg-white/5">
              <p className="font-serif text-5xl text-gold">0{index + 1}</p>
              <h3 className="mt-8 font-serif text-2xl">{step}</h3>
              <p className="mt-4 text-sm leading-7 text-charcoal/65 dark:text-ivory/65">Each milestone includes approvals, budget clarity, and visual references before the team moves forward.</p>
            </Motion.div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden py-20">
        <SectionTitle eyebrow="Testimonials" title="Designed for the way clients actually live." />
        <div className="flex w-[200%] gap-5 marquee px-5">
          {[...testimonials, ...testimonials].map(([name, city, quote], index) => (
            <div key={`${name}-${index}`} className="w-[420px] rounded-[1.75rem] border border-gold/20 bg-white/60 p-7 shadow-soft dark:bg-white/5">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-gold font-serif text-xl text-ink">{name[0]}</div>
                <div>
                  <p className="font-bold">{name}</p>
                  <p className="text-sm text-copper">{city}</p>
                </div>
              </div>
              <p className="mt-6 font-serif text-2xl leading-9">“{quote}”</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-7xl gap-8 px-5 py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.36em] text-copper">Lead consultation</p>
          <h2 className="font-serif text-4xl leading-tight md:text-6xl">Ready to transform your space?</h2>
          <p className="mt-6 text-lg leading-8 text-charcoal/70 dark:text-ivory/70">Share your site size, city, and dream. Our design team will respond with a free consultation slot and a recommended project roadmap.</p>
          <div className="mt-8 grid gap-3 text-sm">
            {["Founder-led design direction", "Transparent execution milestones", "Material palettes for Indian climate"].map((item) => (
              <p key={item} className="flex items-center gap-3"><Check size={18} className="text-copper" /> {item}</p>
            ))}
          </div>
        </div>
        <form className="glass premium-border rounded-[2rem] p-6 md:p-8">
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-gold/20 bg-ink/5 p-4 dark:bg-ivory/5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-copper">AI intake</p>
              <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">Lead brief becomes a room-wise design map.</p>
            </div>
            <WandSparkles className="text-gold" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {["Name", "Phone", "Email", "Project Type"].map((field) => (
              <label key={field} className="grid gap-2 text-sm font-medium">
                {field}
                <input className="rounded-2xl border border-gold/20 bg-white/65 px-4 py-4 outline-none transition focus:border-gold dark:bg-ink/55" placeholder={field === "Project Type" ? "Home, Office, Kitchen..." : field} />
              </label>
            ))}
          </div>
          <label className="mt-4 grid gap-2 text-sm font-medium">
            Brief
            <textarea rows={4} className="rounded-2xl border border-gold/20 bg-white/65 px-4 py-4 outline-none transition focus:border-gold dark:bg-ink/55" placeholder="Tell us about your location, timeline, and budget range." />
          </label>
          <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-ink transition hover:scale-[1.02]">
            Request Consultation <Send size={18} />
          </button>
        </form>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle eyebrow="Journal" title="SEO-ready stories for homeowners." />
        <div className="grid gap-5 md:grid-cols-3">
          {blogs.map((post) => (
            <article key={post.title} className="magnetic-card group overflow-hidden rounded-[1.75rem] bg-white/60 shadow-soft dark:bg-white/5">
              <div className="relative h-64 overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover transition duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-copper">{post.tag}</p>
                <h3 className="mt-3 font-serif text-2xl">{post.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-ink px-5 py-14 text-ivory">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <h2 className="font-serif text-4xl">ThirdEye Interior</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-ivory/65">Premium interior design, turnkey execution, and 3D visualization for modern Indian homes and businesses.</p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Mail, Phone].map((Icon, index) => (
                <span key={index} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-gold"><Icon size={18} /></span>
              ))}
            </div>
          </div>
          <div className="grid gap-3 text-sm text-ivory/70">
            <p className="flex gap-3"><MapPin size={18} className="text-gold" /> Serving Delhi NCR, Mumbai, Pune, Bengaluru, Jaipur and pan-India projects</p>
            <p className="flex gap-3"><Phone size={18} className="text-gold" /> +91 98765 43210</p>
            <p className="flex gap-3"><Mail size={18} className="text-gold" /> hello@thirdeyeinterior.in</p>
          </div>
          <iframe title="ThirdEye Interior map" className="h-56 w-full rounded-3xl border-0 grayscale" loading="lazy" src="https://www.google.com/maps?q=India&output=embed" />
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:flex-row">
          <p>Copyright 2026 ThirdEye Interior. All rights reserved.</p>
          <p>Luxury interiors. Thoughtful execution. Indian soul.</p>
        </div>
      </footer>

      <Link href="https://wa.me/919876543210?text=Hi%20ThirdEye%20Interior%2C%20I%20want%20a%20free%20consultation" className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25D366] px-5 py-4 font-bold text-white shadow-glow transition hover:scale-105">
        WhatsApp
      </Link>
    </main>
  );
}
