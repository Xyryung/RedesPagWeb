import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info } from 'lucide-react'
import { quoteAddons, quoteProjectTypes, REF_PRICE_PER_OUTLET } from '../../data/services'

const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })

export default function QuoteSection() {
  const [type, setType] = useState(quoteProjectTypes[0])
  const [points, setPoints] = useState(100)
  const [addons, setAddons] = useState<string[]>([])
  const [errors, setErrors] = useState<{ nombre?: string; correo?: string }>({})
  const [sent, setSent] = useState<null | { nombre: string }>(null)

  const cabling = type === 'Cableado estructurado'
  const estimate = Math.round(points * REF_PRICE_PER_OUTLET)
  const days = Math.ceil(points / 14)

  const toggleAddon = (a: string) => setAddons((l) => (l.includes(a) ? l.filter((x) => x !== a) : [...l, a]))

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nombre = String(f.get('nombre')).trim()
    const er: typeof errors = {}
    if (!nombre) er.nombre = 'Escribe tu nombre.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.get('correo')))) er.correo = 'Escribe un correo válido.'
    setErrors(er)
    if (!Object.keys(er).length) setSent({ nombre })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card text-center" role="status">
            <CheckCircle2 className="mx-auto h-14 w-14 text-brand-light" />
            <h3 className="mt-4 text-2xl font-bold">Solicitud de cotización lista, {sent.nombre}</h3>
            <p className="mx-auto mt-2 max-w-md text-muted">Este sitio es una demostración académica: los datos no se envían a ningún lugar. En una operación real, aquí iniciaría el levantamiento técnico.</p>
            <button className="btn btn-primary mt-6" onClick={() => setSent(null)}>Hacer otra cotización</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate className="card grid gap-5" aria-label="Solicitud de cotización">
            <div>
              <label htmlFor="q-tipo" className="mb-1 block text-sm font-medium">Tipo de proyecto</label>
              <select id="q-tipo" className="input" value={type} onChange={(e) => setType(e.target.value)}>
                {quoteProjectTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="q-puntos" className="mb-1 flex justify-between text-sm font-medium">
                <span>Cantidad de salidas (puntos)</span><span className="font-mono text-brand">{points}</span>
              </label>
              <input id="q-puntos" type="range" min={10} max={600} step={10} value={points} onChange={(e) => setPoints(Number(e.target.value))} className="w-full accent-brand" />
              <div className="flex justify-between text-xs text-muted"><span>10</span><span>600</span></div>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Servicios que te interesan</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {quoteAddons.map((a) => (
                  <label key={a} className={`flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm transition ${addons.includes(a) ? 'border-brand bg-brand-soft' : 'border-gray-200 hover:border-brand-light'}`}>
                    <input type="checkbox" checked={addons.includes(a)} onChange={() => toggleAddon(a)} className="accent-brand" />{a}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="q-nombre" className="mb-1 block text-sm font-medium">Nombre *</label>
                <input id="q-nombre" name="nombre" className="input" autoComplete="name" aria-invalid={!!errors.nombre} />
                {errors.nombre && <p role="alert" className="mt-1 text-xs text-red-500">{errors.nombre}</p>}
              </div>
              <div>
                <label htmlFor="q-correo" className="mb-1 block text-sm font-medium">Correo *</label>
                <input id="q-correo" name="correo" type="email" className="input" autoComplete="email" aria-invalid={!!errors.correo} />
                {errors.correo && <p role="alert" className="mt-1 text-xs text-red-500">{errors.correo}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="q-notas" className="mb-1 block text-sm font-medium">Detalles del edificio u oficina</label>
              <textarea id="q-notas" name="notas" rows={3} className="input" placeholder="Número de pisos, tipo de uso, fecha deseada…" />
            </div>
            <button type="submit" className="btn btn-primary w-full sm:w-auto sm:justify-self-start">Solicitar cotización</button>
          </motion.form>
        )}
      </AnimatePresence>

      <aside className="card h-fit bg-ink text-white lg:sticky lg:top-28" aria-live="polite">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-light">Estimado referencial</p>
        {cabling ? (
          <>
            <p className="mt-2 font-display text-4xl font-bold">≈ USD {fmt(estimate)}</p>
            <p className="mt-1 text-sm text-gray-300">{points} salidas × USD {REF_PRICE_PER_OUTLET.toFixed(2)}</p>
            <p className="mt-4 text-sm text-gray-300">Instalación: ≈ {days} días de trabajo con 4 cuadrillas de 3 técnicos (≈ 14 puntos por día).</p>
          </>
        ) : (
          <p className="mt-2 text-gray-300">Este tipo de proyecto se cotiza después del levantamiento técnico.</p>
        )}
        {addons.length > 0 && <p className="mt-4 text-sm text-gray-300">Seleccionaste {addons.length} servicio(s) adicional(es): se cotizan por partida en la propuesta formal.</p>}
        <p className="mt-5 flex gap-2 rounded-lg bg-white/10 p-3 text-xs text-gray-300">
          <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
          Referencia: precio del pliego de Brisas del Golf (USD 61,600 por 490 salidas). No es una oferta vinculante; el precio real depende del levantamiento y de los supuestos de cada obra.
        </p>
      </aside>
    </div>
  )
}
