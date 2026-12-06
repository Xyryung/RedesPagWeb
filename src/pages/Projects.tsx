import { Link } from 'react-router-dom'
import { CalendarDays, CheckCircle2, Clock, MapPin, Quote, Star } from 'lucide-react'
import { Counter, Reveal, SectionTitle } from '../components/ui'
import { avgRating, projects, totalOutlets } from '../data/projects'
import type { Project } from '../data/projects'

/** Cinco estrellas con relleno proporcional a la calificación (por ejemplo 4.7 de 5). */
function Stars({ rating }: { rating: number }) {
  const row = (filled: boolean) => (
    <span className="flex w-max gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`h-5 w-5 shrink-0 ${filled ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} aria-hidden="true" />
      ))}
    </span>
  )
  return (
    <span className="relative inline-block" role="img" aria-label={`${rating} de 5 estrellas`}>
      {row(false)}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>{row(true)}</span>
    </span>
  )
}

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

        <figure className="mt-6 rounded-2xl border-l-4 border-brand bg-gray-50 p-5">
          <div className="flex items-center gap-3">
            <Stars rating={p.rating} />
            <span className="text-sm font-semibold">{p.rating.toFixed(1)} / 5</span>
            <span className="text-xs text-muted">satisfacción del cliente</span>
          </div>
          <blockquote className="mt-3 flex gap-2">
            <Quote className="h-5 w-5 shrink-0 rotate-180 text-brand-light" aria-hidden="true" />
            <p className="italic">{p.quote}</p>
          </blockquote>
          <figcaption className="mt-3 text-sm"><span className="font-semibold">{p.author}</span><span className="text-muted">, {p.authorRole}</span></figcaption>
        </figure>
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
            Redes que hoy funcionan en una clínica, un hotel, una bodega y un colegio. Esto es lo que hicimos en cada uno y lo que opinan sus responsables.
          </p>
        </div>
      </section>

      <section className="bg-ink py-12" aria-label="Cifras de los proyectos">
        <div className="container-x grid grid-cols-2 gap-8 md:grid-cols-4">
          <div><p className="font-display text-4xl font-bold text-brand-light"><Counter value={projects.length} /></p><p className="mt-1 text-sm text-gray-300">proyectos entregados</p></div>
          <div><p className="font-display text-4xl font-bold text-brand-light"><Counter value={totalOutlets} /></p><p className="mt-1 text-sm text-gray-300">salidas de red instaladas</p></div>
          <div><p className="font-display text-4xl font-bold text-brand-light"><Counter value={100} suffix=" %" /></p><p className="mt-1 text-sm text-gray-300">de los enlaces certificados</p></div>
          <div><p className="font-display text-4xl font-bold text-brand-light">{avgRating.toFixed(1)} / 5</p><p className="mt-1 text-sm text-gray-300">satisfacción promedio</p></div>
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
