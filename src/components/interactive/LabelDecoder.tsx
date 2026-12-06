import { useState } from 'react'
import { labelExamples } from '../../data/services'

interface Seg { text: string; meaning: string; color: string }
interface Result { segs: Seg[]; summary: string }

const C = ['#2563EB', '#16A34A', '#7C3AED', '#F97316', '#06B6D4']

function decode(raw: string): Result | null {
  const v = raw.trim().toUpperCase()
  let m: RegExpMatchArray | null
  if ((m = v.match(/^(\d{2})([A-Z])-([A-Z])(\d{2})$/))) {
    return { summary: `Piso ${m[1]} · Cuarto ${m[2]} · Panel ${m[3]} · Puerto ${Number(m[4])}`, segs: [
      { text: m[1], meaning: 'Piso', color: C[0] }, { text: m[2], meaning: 'Cuarto', color: C[1] },
      { text: '-', meaning: '', color: '#9CA3AF' }, { text: m[3], meaning: 'Panel', color: C[2] }, { text: m[4], meaning: 'Puerto', color: C[3] }] }
  }
  if ((m = v.match(/^00M\/(\d{2})([A-Z])-R(\d)\.(\d{2})$/))) {
    return { summary: `Hilo ${Number(m[4])} del cable de backbone del MDF al IDF-${m[1]}${m[2]} por la ruta ${m[3]}`, segs: [
      { text: '00M', meaning: 'MDF', color: C[4] }, { text: '/', meaning: '', color: '#9CA3AF' },
      { text: m[1], meaning: 'Piso', color: C[0] }, { text: m[2], meaning: 'Cuarto', color: C[1] },
      { text: '-R' + m[3], meaning: `Ruta ${m[3]}`, color: C[2] }, { text: '.' + m[4], meaning: `Hilo ${Number(m[4])}`, color: C[3] }] }
  }
  if ((m = v.match(/^00M\/(\d{2})([A-Z])-R(\d)$/))) {
    return { summary: `Cable de backbone del MDF al IDF-${m[1]}${m[2]} por la ruta ${m[3]}`, segs: [
      { text: '00M', meaning: 'MDF', color: C[4] }, { text: '/', meaning: '', color: '#9CA3AF' },
      { text: m[1], meaning: 'Piso', color: C[0] }, { text: m[2], meaning: 'Cuarto', color: C[1] },
      { text: '-R' + m[3], meaning: `Ruta ${m[3]}`, color: C[2] }] }
  }
  if ((m = v.match(/^TGB-(\d{2})([A-Z])$/))) {
    return { summary: `Barra de tierra del IDF-${m[1]}${m[2]}`, segs: [
      { text: 'TGB', meaning: 'Barra de tierra', color: C[2] }, { text: '-', meaning: '', color: '#9CA3AF' },
      { text: m[1], meaning: 'Piso', color: C[0] }, { text: m[2], meaning: 'Cuarto', color: C[1] }] }
  }
  if ((m = v.match(/^FS-([A-Z])-(\d{2})$/))) {
    return { summary: `Sello cortafuego en el Shaft ${m[1]}, losa del piso ${Number(m[2])}`, segs: [
      { text: 'FS', meaning: 'Sello cortafuego', color: C[3] }, { text: '-', meaning: '', color: '#9CA3AF' },
      { text: m[1], meaning: `Shaft ${m[1]}`, color: C[1] }, { text: '-', meaning: '', color: '#9CA3AF' },
      { text: m[2], meaning: 'Losa del piso', color: C[0] }] }
  }
  return null
}

export default function LabelDecoder() {
  const [value, setValue] = useState('05A-A12')
  const res = decode(value)

  return (
    <div className="card">
      <label htmlFor="lbl" className="mb-1 block text-sm font-medium">Etiqueta TIA-606</label>
      <input id="lbl" className="input font-mono" value={value} onChange={(e) => setValue(e.target.value)} spellCheck={false} autoComplete="off" />
      <div className="mt-2 flex flex-wrap gap-2">
        {labelExamples.map((e) => (
          <button key={e} onClick={() => setValue(e)} className="tag hover:bg-brand hover:text-white">{e}</button>
        ))}
      </div>
      <div className="mt-5 min-h-[7rem]" aria-live="polite">
        {res ? (
          <>
            <div className="flex flex-wrap items-end font-mono text-3xl">
              {res.segs.map((s, i) => (
                <span key={i} className="flex flex-col items-center px-0.5">
                  <span style={{ color: s.color }} className="font-medium">{s.text}</span>
                  <span className="mt-1 h-1 w-full rounded" style={{ background: s.color }} />
                  <span className="mt-1 font-sans text-[11px]" style={{ color: s.color }}>{s.meaning}</span>
                </span>
              ))}
            </div>
            <p className="mt-4 rounded-lg bg-brand-soft p-3 text-sm">{res.summary}</p>
          </>
        ) : (
          <p className="text-sm text-muted">No reconozco ese formato. Prueba con uno de los ejemplos.</p>
        )}
      </div>
    </div>
  )
}
