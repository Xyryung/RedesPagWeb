import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import NetworkBackground from '../components/NetworkBackground'
import BuildingExplorer from '../components/interactive/BuildingExplorer'
import Lightbox from '../components/Lightbox'
import ContactForm from '../components/ContactForm'
import { Counter, Reveal, SectionTitle } from '../components/ui'
import { facts, phases, stats, whyCards } from '../data/site'
import { gallery } from '../data/team'
import topologia from '../assets/topologia-logica.png'

const laminas = import.meta.glob('../assets/laminas/*.png', { eager: true, import: 'default' }) as Record<string, string>
const laminaSrc = (file: string) => laminas[`../assets/laminas/${file}.png`]

const galleryItems = [
  ...gallery.map((g) => ({ src: laminaSrc(g.file), code: g.code, title: g.title })),
  { src: topologia, code: 'TOPO', title: 'Topología lógica: borde, core y acceso' },
]

export default function Home() {
  const [openPhase, setOpenPhase] = useState(0)
  const [lb, setLb] = useState<number | null>(null)

  return (
    <>
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-white pt-20">
        <NetworkBackground />
        <div className="container-x relative">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Conectamos espacios, <span className="text-brand">impulsamos negocios.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-6 max-w-xl text-lg text-muted">
            Diseñamos, instalamos y certificamos cableado estructurado y redes corporativas listas para crecer.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-8 flex flex-wrap gap-3">
            <Link to="/servicios" className="btn btn-primary">Ver servicios</Link>
            <a href="#caso" className="btn border border-ink hover:bg-ink hover:text-white">Conoce el proyecto Brisas del Golf</a>
          </motion.div>
        </div>
      </section>

      <section className="bg-ink py-14" aria-label="Cifras clave">
        <div className="container-x grid grid-cols-2 gap-8 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-bold text-brand-light"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="mt-1 text-sm text-gray-300">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="caso" className="py-20">
        <div className="container-x">
          <SectionTitle eyebrow="Caso insignia" title="Edificio de Oficinas Brisas del Golf" subtitle="Para GRUPO NOVA diseñamos la infraestructura completa de un edificio corporativo de 10 pisos de oficinas, más lobby, dos niveles de estacionamiento y roof-top: 40 oficinas independientes conectadas con datos, voz, video, CCTV y control de acceso." />
          <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <Reveal key={f.label} className="card">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">{f.label}</p>
                <p className="mt-2 font-medium">{f.value}</p>
              </Reveal>
            ))}
          </div>
          <h3 className="mb-4 text-xl font-bold">Explorador del edificio</h3>
          <BuildingExplorer />
        </div>
      </section>

      <section className="bg-brand-soft py-20">
        <div className="container-x">
          <SectionTitle eyebrow="Por qué Gruppe 6" title="Infraestructura que no te deja a medias" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyCards.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full transition hover:-translate-y-1 hover:border-brand-light hover:shadow-lg">
                  <Icon className="h-9 w-9 text-brand" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionTitle eyebrow="Metodología" title="Las 6 fases del proyecto" />
          <ol className="relative grid gap-3 md:grid-cols-6">
            {phases.map((p, i) => {
              const open = openPhase === i
              return (
                <li key={p.n} className="md:col-span-1">
                  <button
                    aria-expanded={open}
                    onClick={() => setOpenPhase(open ? -1 : i)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition md:flex-col md:items-start ${open ? 'border-brand bg-brand text-white' : 'border-gray-200 hover:border-brand-light'}`}
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm ${open ? 'bg-white text-brand' : 'bg-brand-soft text-brand'}`}>{p.n}</span>
                    <span className="text-sm font-semibold">Fase {p.n}: {p.title}</span>
                    <ChevronDown className={`ml-auto h-4 w-4 shrink-0 transition md:hidden ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-1 pt-2 text-sm text-muted md:hidden">{p.text}</motion.p>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ol>
          <AnimatePresence mode="wait">
            {openPhase >= 0 && (
              <motion.div key={openPhase} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card mt-4 hidden md:block" aria-live="polite">
                <h3 className="font-bold">Fase {phases[openPhase].n}: {phases[openPhase].title}</h3>
                <p className="mt-1 text-muted">{phases[openPhase].text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="container-x">
          <SectionTitle eyebrow="Planos" title="Galería de planos" subtitle="Haz clic en una lámina para verla a pantalla completa, con zoom y arrastre." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((g, i) => (
              <button key={g.code} onClick={() => setLb(i)} className="group overflow-hidden rounded-xl border border-gray-200 bg-white text-left transition hover:shadow-lg">
                <img src={g.src} alt={`${g.code}: ${g.title}`} loading="lazy" className="aspect-[4/3] w-full object-cover transition group-hover:scale-105" />
                <span className="block p-3 text-sm"><span className="font-mono text-brand">{g.code}</span> · {g.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {lb !== null && <Lightbox items={galleryItems} index={lb} onChange={setLb} onClose={() => setLb(null)} />}

      <section id="contacto" className="relative overflow-hidden bg-ink py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="text-white">
            <h2 className="text-3xl font-bold sm:text-4xl">¿Tu edificio necesita una red que no falle?</h2>
            <p className="mt-4 text-gray-300">Cuéntanos de tu proyecto y te respondemos con una propuesta técnica clara.</p>
            <Link to="/servicios#cotizar" className="btn btn-ghost mt-6 text-white">Ir al cotizador</Link>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
