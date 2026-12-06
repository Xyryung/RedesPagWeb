import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { quoteProjectTypes } from '../data/services'

type Errors = Partial<Record<'nombre' | 'correo' | 'puntos' | 'mensaje', string>>

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const er: Errors = {}
    if (!String(f.get('nombre')).trim()) er.nombre = 'Escribe tu nombre.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.get('correo')))) er.correo = 'Escribe un correo válido.'
    const puntos = String(f.get('puntos')).trim()
    if (puntos && (!/^\d+$/.test(puntos) || Number(puntos) < 1)) er.puntos = 'Usa un número entero positivo.'
    if (!String(f.get('mensaje')).trim()) er.mensaje = 'Cuéntanos brevemente tu proyecto.'
    setErrors(er)
    if (Object.keys(er).length === 0) setSent(true)
  }

  const err = (m?: string) => m && <p role="alert" className="mt-1 text-xs text-red-500">{m}</p>

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-white p-10 text-center text-ink" role="status">
          <CheckCircle2 className="mx-auto h-14 w-14 text-brand-light" />
          <h3 className="mt-4 text-2xl font-bold">¡Mensaje recibido!</h3>
          <p className="mt-2 text-muted">Gracias por escribirnos. Este sitio es una demostración académica, por lo que los datos no se envían a ningún lugar.</p>
          <button className="btn btn-primary mt-6" onClick={() => setSent(false)}>Enviar otro mensaje</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate className="grid gap-4 rounded-2xl bg-white p-6 text-ink sm:grid-cols-2" aria-label="Formulario de contacto">
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="nombre">Nombre *</label>
            <input id="nombre" name="nombre" className="input" autoComplete="name" aria-invalid={!!errors.nombre} />
            {err(errors.nombre)}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="empresa">Empresa</label>
            <input id="empresa" name="empresa" className="input" autoComplete="organization" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="correo">Correo *</label>
            <input id="correo" name="correo" type="email" className="input" autoComplete="email" aria-invalid={!!errors.correo} />
            {err(errors.correo)}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="tipo">Tipo de proyecto</label>
            <select id="tipo" name="tipo" className="input" defaultValue={quoteProjectTypes[0]}>
              {quoteProjectTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium" htmlFor="puntos">Cantidad aproximada de puntos</label>
            <input id="puntos" name="puntos" inputMode="numeric" className="input" aria-invalid={!!errors.puntos} />
            {err(errors.puntos)}
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium" htmlFor="mensaje">Mensaje *</label>
            <textarea id="mensaje" name="mensaje" rows={4} className="input" aria-invalid={!!errors.mensaje} />
            {err(errors.mensaje)}
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className="btn btn-primary w-full sm:w-auto">Enviar mensaje</button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
