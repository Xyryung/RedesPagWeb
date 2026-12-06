import { useState } from 'react'
import { motion } from 'framer-motion'
import { levels } from '../../data/building'

const ROW = 34
const TOP = 14
const BX = 20
const BW = 300
const SHAFT_A = BX + 60
const SHAFT_B = BX + BW - 60

const fill = (k: string, active: boolean) => {
  if (active) return '#00A82D'
  if (k === 'roof') return '#FED7AA'
  if (k === 'office') return '#E8F5EA'
  if (k === 'ground') return '#BBF7D0'
  return '#E5E7EB'
}

export default function BuildingExplorer() {
  const [sel, setSel] = useState('pb')
  const [backbone, setBackbone] = useState(false)
  const level = levels.find((l) => l.id === sel)!
  const H = TOP * 2 + ROW * levels.length
  const mdfY = TOP + ROW * levels.findIndex((l) => l.id === 'pb') + ROW / 2
  const idfRows = levels.filter((l) => l.kind === 'office' || l.kind === 'roof')

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <div>
        <button
          role="switch"
          aria-checked={backbone}
          onClick={() => setBackbone((b) => !b)}
          className="mb-3 flex items-center gap-3 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium"
        >
          <span className={`relative h-5 w-9 rounded-full transition ${backbone ? 'bg-fiber' : 'bg-gray-300'}`}>
            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${backbone ? 'left-[18px]' : 'left-0.5'}`} />
          </span>
          Mostrar backbone
        </button>
        <svg viewBox={`0 0 ${BX * 2 + BW} ${H}`} className="w-full rounded-xl border border-gray-200 bg-white" role="group" aria-label="Corte vertical del edificio">
          {levels.map((l, i) => {
            const y = TOP + i * ROW
            const active = l.id === sel
            return (
              <g
                key={l.id}
                tabIndex={0}
                role="button"
                aria-label={`${l.name}. ${l.total} salidas`}
                aria-pressed={active}
                className="cursor-pointer"
                onMouseEnter={() => setSel(l.id)}
                onFocus={() => setSel(l.id)}
                onClick={() => setSel(l.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(l.id) } }}
              >
                <rect x={BX} y={y} width={BW} height={ROW - 2} rx={4} fill={fill(l.kind, active)} stroke={active ? '#007A1F' : '#D1D5DB'} />
                <text x={BX + BW / 2} y={y + ROW / 2 + 3} textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fill={active ? '#fff' : '#0F1412'}>{l.name}</text>
              </g>
            )
          })}
          <line x1={SHAFT_A} y1={TOP} x2={SHAFT_A} y2={H - TOP} stroke="#9CA3AF" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
          <line x1={SHAFT_B} y1={TOP} x2={SHAFT_B} y2={H - TOP} stroke="#9CA3AF" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
          <text x={SHAFT_A} y={H - 2} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#6B7280">Shaft A (N)</text>
          <text x={SHAFT_B} y={H - 2} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#6B7280">Shaft B (S)</text>
          {backbone && (
            <g aria-hidden="true">
              <motion.line x1={SHAFT_A} x2={SHAFT_A} y1={mdfY} y2={TOP + ROW / 2} stroke="#06B6D4" strokeWidth="3" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1 } as never} transition={{ duration: 1 }} />
              <motion.line x1={SHAFT_B} x2={SHAFT_B} y1={mdfY} y2={TOP + ROW / 2} stroke="#06B6D4" strokeWidth="3" strokeDasharray="6 5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} />
              {idfRows.map((l) => {
                const y = TOP + ROW * levels.indexOf(l) + ROW / 2
                return (
                  <g key={l.id}>
                    <circle cx={SHAFT_A} cy={y} r="4" fill="#06B6D4" />
                    <circle cx={SHAFT_B} cy={y} r="4" fill="#06B6D4" />
                  </g>
                )
              })}
              <rect x={SHAFT_A - 4} y={mdfY - 4} width="8" height="8" fill="#0F1412" />
              <rect x={SHAFT_B - 4} y={mdfY - 4} width="8" height="8" fill="#0F1412" />
            </g>
          )}
        </svg>
        {backbone && (
          <p className="mt-2 text-xs text-muted">
            <span className="inline-block h-0.5 w-6 bg-fiber align-middle" /> Ruta 1 por Shaft A (continua) ·{' '}
            <span className="inline-block w-6 border-t-2 border-dashed border-fiber align-middle" /> Ruta 2 por Shaft B (discontinua)
          </p>
        )}
      </div>

      <motion.div key={level.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="card self-start" aria-live="polite">
        <h3 className="text-2xl font-bold">{level.name}</h3>
        <p className="mt-1 text-sm text-muted">Atendido por <span className="tag">{level.servedBy}</span></p>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
          {[
            ['Datos', level.data, '#2563EB'],
            ['Voz', level.voice, '#16A34A'],
            ['CCTV y acceso', level.cctv, '#7C3AED'],
            ['Otros', level.others, '#F97316'],
          ].map(([k, v, c]) => (
            <div key={k as string} className="rounded-lg border border-gray-200 p-3" style={{ borderLeft: `4px solid ${c}` }}>
              <dt className="text-muted">{k}</dt>
              <dd className="font-mono text-xl font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        {level.othersNote && <p className="mt-3 text-sm text-muted">Otros: {level.othersNote}.</p>}
        <p className="mt-4 font-medium">Total: <span className="font-mono text-brand">{level.total}</span> salidas</p>
        {level.extra && <p className="mt-3 rounded-lg bg-brand-soft p-3 text-sm">{level.extra}</p>}
        {level.id === 'p10' && <p className="mt-3 text-sm text-muted">El roof-top (10 salidas) se atiende desde los IDF del piso 10.</p>}
      </motion.div>
    </div>
  )
}
