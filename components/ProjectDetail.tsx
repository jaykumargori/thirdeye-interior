"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Motion, fadeUp, stagger } from "./Motion";
import type { projects } from "./site-data";

type Project = (typeof projects)[number];

export default function ProjectDetail({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const [beforeWidth, setBeforeWidth] = useState(48);

  return (
    <main className="min-h-screen bg-ivory text-ink dark:bg-ink dark:text-ivory">
      <section className="relative min-h-[82vh] overflow-hidden">
        <Image src={project.gallery[active]} alt={project.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-24 text-ivory">
          <Link href="/#projects" className="mb-auto inline-flex w-fit items-center gap-2 rounded-full border border-ivory/25 px-4 py-2 text-sm backdrop-blur transition hover:bg-ivory hover:text-ink">
            <ArrowLeft size={16} /> Back to projects
          </Link>
          <Motion.div variants={stagger} initial="hidden" animate="show">
            <Motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.42em] text-gold">{project.category} / {project.location}</Motion.p>
            <Motion.h1 variants={fadeUp} className="max-w-4xl font-serif text-5xl leading-none md:text-8xl">{project.title}</Motion.h1>
            <Motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-ivory/75">A cinematic interior story focused on material honesty, emotional warmth, and daily usability.</Motion.p>
          </Motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {project.gallery.map((image, index) => (
            <button key={image} onClick={() => setActive(index)} className={`relative h-64 overflow-hidden rounded-3xl border ${active === index ? "border-gold" : "border-transparent"}`}>
              <Image src={image} alt={`${project.title} gallery ${index + 1}`} fill className="object-cover transition duration-700 hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.36em] text-copper">Before / after</p>
          <div className="relative h-[520px] overflow-hidden rounded-[2rem] shadow-soft">
            <Image src={project.gallery[1]} alt={`${project.title} after`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
            <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${beforeWidth}%` }}>
              <Image src={project.gallery[2]} alt={`${project.title} before`} fill className="object-cover grayscale" sizes="(max-width: 1024px) 100vw, 60vw" />
            </div>
            <div className="absolute inset-x-6 bottom-6 rounded-full bg-ink/65 p-4 backdrop-blur">
              <input aria-label="Before after comparison" type="range" min="10" max="90" value={beforeWidth} onChange={(event) => setBeforeWidth(Number(event.target.value))} className="w-full accent-gold" />
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-gold/20 bg-white/60 p-8 shadow-soft dark:bg-white/5">
          <p className="text-xs uppercase tracking-[0.36em] text-copper">Materials used</p>
          <h2 className="mt-4 font-serif text-4xl">A palette built for touch, light, and longevity.</h2>
          <div className="mt-8 grid gap-3">
            {project.materials.map((material) => (
              <p key={material} className="flex items-center gap-3 rounded-2xl bg-ivory/70 p-4 dark:bg-ink/60">
                <CheckCircle2 className="text-gold" size={20} /> {material}
              </p>
            ))}
          </div>
          <blockquote className="mt-8 border-l-2 border-gold pl-5 font-serif text-2xl leading-9 text-copper">“{project.testimonial}”</blockquote>
          <Link href="/#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-4 font-bold text-ink transition hover:scale-105">
            Start a similar project <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
