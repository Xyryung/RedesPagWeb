import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Target, Eye, Award, Globe2, Lightbulb, BadgeCheck, Wrench, Layers, Lock, Smile } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal, SectionTitle } from '../components/ui'
import { mission, vision, objectives, process, resources, standards, team } from '../data/team'

const objIcons: LucideIcon[] = [Award, Globe2, Lightbulb, BadgeCheck, Wrench, Layers, Lock, Smile]

// Centro horizontal de la columna i (0, 1 o 2) en una grilla de 3 columnas con gap-4 (1rem).
// Ancho de columna = (100% - 2 gaps) / 3, así que su centro es la mitad de eso más i columnas y gaps.
const colCenter = (i: number) => `calc((100% - 2rem) / 6 + ${i} * ((100% - 2rem) / 3 + 1rem))`

/** Líneas del organigrama: tronco, barra horizontal y una bajada por cada tarjeta de área. */
function OrgConnector() {
  const reduce = useReducedMotion()
  const grow = (axis: 'scaleX' | 'scaleY', delay: number) => ({
    initial: reduce ? false : { [axis]: 0 },
    whileInView: { [axis]: 1 },
    viewport: { once: true },
    transition: { duration: 0.35, delay },
  })
  return (
    <div className="relative hidden h-12 md:block" aria-hidden="true">
      <motion.span className="absolute left-1/2 top-0 -ml-px h-6 w-0.5 origin-top bg-brand" {...grow('scaleY', 0)} />
      <motion.span className="absolute top-6 -mt-px h-0.5 bg-brand" style={{ left: colCenter(0), right: colCenter(0) }} {...grow('scaleX', 0.3)} />
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="absolute top-6 -ml-px h-6 w-0.5 origin-top bg-brand" style={{ left: colCenter(i) }} {...grow('scaleY', 0.6)} />
      ))}
    </div>
  )
}

function TeamCard({ p }: { p: (typeof team)[number] }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div className="perspective">
      <button
        className={`flip block h-48 w-full text-left ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        aria-label={`${p.name}, ${p.role}. Mostrar responsabilidades`}
        aria-pressed={flipped}
      >
        <div className="flip-inner relative h-full w-full">
          <div className="flip-face card absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand font-display text-xl font-bold text-white">{p.initials}</span>
            <p className="mt-3 font-bold">{p.name}</p>
            <p className="text-sm text-brand">{p.role}</p>
          </div>
          <div className="flip-face flip-back absolute inset-0 flex flex-col justify-center rounded-2xl bg-brand p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/70">Responsabilidades</p>
            <p className="mt-2 text-sm">{p.resp}</p>
          </div>
        </div>
      </button>
    </div>
  )
}

export default function About() {
  const procRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: procRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  const [mgmt, ...areas] = team

  return (
    <>
      <section className="bg-brand-soft pb-16 pt-32">
        <div className="container-x">
          <h1 className="text-4xl font-bold sm:text-5xl">Somos Gruppe 6</h1>
          <p className="mt-2 text-xl italic text-brand">Conectamos espacios, impulsamos negocios.</p>
          <p className="mt-5 max-w-2xl text-lg text-muted">Un equipo de ingeniería enfocado en infraestructura de telecomunicaciones: del cómputo de puntos al último reporte de certificación.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="card h-full border-t-4 border-t-brand">
            <Target className="h-9 w-9 text-brand" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold">Misión</h2>
            <p className="mt-3 text-muted">{mission}</p>
          </Reveal>
          <Reveal delay={0.1} className="card h-full border-t-4 border-t-brand-light">
            <Eye className="h-9 w-9 text-brand" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold">Visión</h2>
            <p className="mt-3 text-muted">{vision}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container-x">
          <SectionTitle eyebrow="Estrategia" title="Objetivos estratégicos" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {objectives.map(([t, d], i) => {
              const Icon = objIcons[i]
              return (
                <Reveal key={t} delay={(i % 4) * 0.06}>
                  <div className="card h-full transition hover:-translate-y-1 hover:shadow-lg">
                    <Icon className="h-7 w-7 text-brand" aria-hidden="true" />
                    <h3 className="mt-3 font-bold">{t}</h3>
                    <p className="mt-1 text-sm text-muted">{d}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <SectionTitle eyebrow="Equipo" title="Quién hace qué" subtitle="Toca o pasa el cursor sobre cada tarjeta para ver sus responsabilidades." />
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto w-full max-w-xs"><TeamCard p={mgmt} /></div>
            <OrgConnector />
            <div className="mt-6 grid gap-4 md:mt-0 md:grid-cols-3">
              {areas.map((p) => <TeamCard key={p.name} p={p} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="container-x">
          <SectionTitle dark eyebrow="Proceso" title="Cómo trabajamos" />
          <div className="relative">
            <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-white/15" aria-hidden="true" />
            <motion.div style={{ scaleY: progress }} className="absolute bottom-0 left-4 top-0 w-0.5 origin-top bg-brand-light" aria-hidden="true" />
            <ol ref={procRef} className="space-y-8">
              {process.map(([t, d], i) => (
                <Reveal key={t}>
                  <li className="relative pl-14">
                    <span className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-brand-light font-mono text-sm font-bold text-ink">{i + 1}</span>
                    <h3 className="text-xl font-bold">{t}</h3>
                    <p className="text-gray-300">{d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <SectionTitle eyebrow="Normas" title="Normas con las que trabajamos" subtitle="Pasa el cursor o enfoca una etiqueta para ver qué regula." />
          <ul className="flex flex-wrap gap-3">
            {standards.map(([n, d]) => (
              <li key={n} className="group relative">
                <button className="rounded-full border border-brand bg-brand-soft px-4 py-2 font-mono text-sm text-brand transition hover:bg-brand hover:text-white" aria-describedby={`tip-${n}`}>{n}</button>
                <span id={`tip-${n}`} role="tooltip" className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 w-max max-w-[14rem] -translate-x-1/2 rounded-md bg-ink px-3 py-1.5 text-xs text-white opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-soft py-16">
        <div className="container-x max-w-3xl">
          <SectionTitle title="Recursos que exige un proyecto así" subtitle="Lo que nuestro diseño contempla para ejecutarlo. No son certificaciones que el equipo ya posea." />
          <ul className="space-y-3">
            {resources.map((r) => (
              <li key={r} className="card flex gap-3 !p-4"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />{r}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
