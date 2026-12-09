import { Link } from 'react-router-dom'
import { CalendarDays, CheckCircle2, Clock, Info, MapPin } from 'lucide-react'
import { Counter, Reveal, SectionTitle } from '../components/ui'
import { projects, totalOutlets } from '../data/projects'
import type { Project } from '../data/projects'

function ProjectCase({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article id={p.slug} className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <img src={p.image} alt={p.imageAlt} loading="lazy" className="aspect-[16/10] w-full rounded-2xl border border-gray-200 object-cover shadow-sm" />
        <dl className="mt-4 grid grid-cols-3 gap-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-brand-soft p-3 text-center">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-display text-2xl font-bold text-brand">{m.value}</dd>
              <dd className="text-xs text-muted">{m.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.1} className={flip ? 'lg:order-1' : ''}>
        <p className="font-mono text-xs uppercase tracking-widest text-brand-light">{p.sector}</p>
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{p.client}</h2>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" aria-hidden="true" />{p.location}</span>
          <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4" aria-hidden="true" />{p.year}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" />{p.duration}</span>
        </p>
        <p className="mt-4 text-lg">{p.summary}</p>

        <h3 className="mt-6 font-bold">Qué hicimos</h3>
        <ul className="mt-2 space-y-2">
          {p.done.map((d) => (
            <li key={d} className="flex gap-2 text-muted"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />{d}</li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Servicios aplicados">
          {p.services.map((s) => (
            <li key={s.id}><Link to={`/servicios#${s.id}`} className="tag !text-sm transition hover:bg-brand hover:text-white">{s.label}</Link></li>
          ))}
        </ul>
      </Reveal>
    </article>
  )
}

export default function Projects() {
  return (
    <>
      <section className="bg-brand-soft pb-16 pt-32">
        <div className="container-x">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Proyectos</p>
          <h1 className="mt-1 max-w-3xl text-4xl font-bold sm:text-5xl">Nuestro trabajo</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Ejemplos del tipo de redes que diseñamos para una clínica, un hotel, una bodega y un colegio.
          </p>
        </div>
      </section>

      <div className="container-x pt-8">
        <div role="note" className="flex gap-3 rounded-xl border border-brand/30 bg-brand-soft p-4 text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <p><b>Casos ilustrativos.</b> Gruppe 6 es una empresa ficticia creada para un proyecto académico de la UTP. Estos casos muestran el tipo de trabajo que haría la empresa; no son clientes reales.</p>
        </div>
      </div>

      <section className="bg-ink py-12 mt-8" aria-label="Cifras de los proyectos">
        <div className="container-x grid grid-cols-2 gap-8 md:grid-cols-3">
          <div><p className="font-display text-4xl font-bold text-brand-light"><Counter value={projects.length} /></p><p className="mt-1 text-sm text-gray-300">casos ilustrativos</p></div>
          <div><p className="font-display text-4xl font-bold text-brand-light"><Counter value={totalOutlets} /></p><p className="mt-1 text-sm text-gray-300">salidas de red instaladas</p></div>
          <div><p className="font-display text-4xl font-bold text-brand-light"><Counter value={100} suffix=" %" /></p><p className="mt-1 text-sm text-gray-300">de los enlaces certificados</p></div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x space-y-20">
          {projects.map((p, i) => <ProjectCase key={p.slug} p={p} flip={i % 2 === 1} />)}
        </div>
      </section>

      <section className="bg-brand-soft py-16">
        <div className="container-x">
          <SectionTitle eyebrow="Siguiente paso" title="¿Tu proyecto es el siguiente?" subtitle="Cuéntanos qué necesitas conectar y te respondemos con una propuesta técnica clara. Si quieres ver hasta dónde llega nuestro nivel de detalle, revisa la propuesta para el Edificio Brisas del Golf." />
          <div className="flex flex-wrap gap-3">
            <Link to="/#contacto" className="btn btn-primary">Contáctanos</Link>
            <Link to="/#caso" className="btn border border-ink hover:bg-ink hover:text-white">Ver la propuesta Brisas del Golf</Link>
          </div>
        </div>
      </section>
    </>
  )
}
