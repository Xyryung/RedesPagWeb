import { useState } from 'react'
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react'

type Key = 'ispA' | 'ispB' | 'fwA' | 'fwB' | 'core1' | 'core2' | 'route1' | 'route2'

const toggles: { key: Key; label: string }[] = [
  { key: 'ispA', label: 'ISP A' },
  { key: 'fwA', label: 'Firewall A' },
  { key: 'core1', label: 'Chasis 1 del core' },
  { key: 'route1', label: 'Ruta de fibra 1 (Shaft A)' },
  { key: 'ispB', label: 'ISP B' },
  { key: 'fwB', label: 'Firewall B' },
  { key: 'core2', label: 'Chasis 2 del core' },
  { key: 'route2', label: 'Ruta de fibra 2 (Shaft B)' },
]

const messages: Record<Key, string> = {
  ispA: 'SD-WAN conmuta todo el tráfico a ISP B (500 Mb/s), priorizando voz y datos de oficina sobre invitados.',
  fwA: 'El clúster HA activo-pasivo pasa al Firewall B automáticamente.',
  core1: 'Cada IDF sigue conectado por su enlace al chasis 2.',
  route1: 'La ruta 2 sube por el Shaft B; ningún piso queda sin servicio.',
  ispB: 'ISP A sigue llevando todo el tráfico; solo se pierde el desborde.',
  fwB: 'El Firewall A (activo) sigue operando; se pierde la redundancia.',
  core2: 'Cada IDF sigue conectado por su enlace al chasis 1.',
  route2: 'La ruta 1 sigue subiendo por el Shaft A; ningún piso queda sin servicio.',
}

const idfs = [
  { x: 100, label: 'IDF piso 1' },
  { x: 270, label: 'IDF pisos 2 a 9' },
  { x: 430, label: 'IDF piso 10' },
  { x: 600, label: 'Acceso MDF' },
]
const X = { A: 170, B: 530 }

export default function FailoverSim() {
  const [down, setDown] = useState<Set<Key>>(new Set())
  const up = (k: Key) => !down.has(k)
  const toggle = (k: Key) => setDown((d) => { const n = new Set(d); n.has(k) ? n.delete(k) : n.add(k); return n })

  const isp = up('ispA') ? 'A' : up('ispB') ? 'B' : null
  const fw = up('fwA') ? 'A' : up('fwB') ? 'B' : null
  const core = up('core1') ? 1 : up('core2') ? 2 : null
  const r1 = up('route1') && up('core1')
  const r2 = up('route2') && up('core2')
  const floorsOk = r1 || r2
  const internetOk = !!isp && !!fw && !!core
  const cuts: string[] = []
  if (!up('ispA') && !up('ispB')) cuts.push('Ambos ISP caídos: sin Internet.')
  if (!up('fwA') && !up('fwB')) cuts.push('Ambos firewalls caídos: sin salida a Internet.')
  if (!up('core1') && !up('core2')) cuts.push('Ambos chasis del core caídos: la red se detiene.')
  if (!up('route1') && !up('route2')) cuts.push('Ambas rutas de fibra caídas: los pisos quedan aislados.')
  if (floorsOk === false && !cuts.length) cuts.push('Los pisos quedan sin enlace al core.')

  const colorOf = (k: Key) => (up(k) ? '#16A34A' : '#DC2626')
  const line = (x1: number, y1: number, x2: number, y2: number, on: boolean, dash = false, key?: string) => (
    <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? '#2563EB' : '#D1D5DB'} strokeWidth={on ? 2.5 : 1.5} strokeDasharray={dash && !on ? '5 4' : undefined} className={on ? 'flow' : ''} />
  )
  const box = (k: Key, cx: number, y: number, w: number, label: string) => (
    <g>
      <rect x={cx - w / 2} y={y} width={w} height={34} rx={8} fill="#fff" stroke={colorOf(k)} strokeWidth={up(k) ? 2 : 3} />
      <text x={cx} y={y + 21} textAnchor="middle" fontSize="12" fontWeight={600} fontFamily="Inter, sans-serif" fill={colorOf(k)}>{label}{up(k) ? '' : ' ✕'}</text>
    </g>
  )

  const active = toggles.filter((t) => down.has(t.key))

  return (
    <div className="card">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Elementos a tumbar">
        {toggles.map((t) => (
          <button key={t.key} aria-pressed={down.has(t.key)} onClick={() => toggle(t.key)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${down.has(t.key) ? 'border-red-600 bg-red-600 text-white' : 'border-gray-300 hover:border-brand'}`}>
            {down.has(t.key) ? 'Restaurar' : 'Tumbar'} {t.label}
          </button>
        ))}
        <button onClick={() => setDown(new Set())} className="ml-auto inline-flex items-center gap-1 rounded-full border border-ink px-3 py-1.5 text-sm font-medium"><RotateCcw className="h-4 w-4" /> Restablecer</button>
      </div>

      <svg viewBox="0 0 700 400" className="w-full rounded-lg bg-gray-50" role="img" aria-label="Diagrama de topología con borde, core y acceso">
        <text x="12" y="18" fontSize="10" fill="#6B7280" fontFamily="JetBrains Mono, monospace">BORDE</text>
        <text x="12" y="118" fontSize="10" fill="#6B7280" fontFamily="JetBrains Mono, monospace">CORE</text>
        {/* ISP -> FW */}
        {line(X.A, 74, X.A, 100, isp === 'A' && fw === 'A', true, 'a')}
        {line(X.B, 74, X.B, 100, isp === 'B' && fw === 'B', true, 'b')}
        {line(X.A, 74, X.B, 100, isp === 'A' && fw === 'B', true, 'c')}
        {line(X.B, 74, X.A, 100, isp === 'B' && fw === 'A', true, 'd')}
        {/* FW -> core */}
        {line(X.A, 134, X.A, 176, fw === 'A' && core === 1, true, 'e')}
        {line(X.B, 134, X.B, 176, fw === 'B' && core === 2, true, 'f')}
        {line(X.A, 134, X.B, 176, fw === 'A' && core === 2, true, 'g')}
        {line(X.B, 134, X.A, 176, fw === 'B' && core === 1, true, 'h')}
        {/* SVL */}
        <line x1={X.A + 55} y1={193} x2={X.B - 55} y2={193} stroke={up('core1') && up('core2') ? '#007A1F' : '#D1D5DB'} strokeWidth="3" />
        <text x="350" y="186" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#6B7280">StackWise Virtual</text>
        {/* Servidores */}
        <rect x="290" y="204" width="120" height="30" rx="6" fill="#fff" stroke="#9CA3AF" />
        <text x="350" y="223" textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fill="#0F1412">Servidores</text>
        <line x1="290" y1="219" x2={X.A + 55} y2="205" stroke="#9CA3AF" />
        <line x1="410" y1="219" x2={X.B - 55} y2="205" stroke="#9CA3AF" />
        {/* core -> IDF */}
        {idfs.map((f) => line(X.A, 210, f.x, 300, r1, true, `r1-${f.x}`))}
        {idfs.map((f) => line(X.B, 210, f.x, 300, r2, true, `r2-${f.x}`))}
        <text x="60" y="262" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={up('route1') ? '#06B6D4' : '#DC2626'}>Ruta 1 · Shaft A</text>
        <text x="560" y="262" textAnchor="end" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={up('route2') ? '#06B6D4' : '#DC2626'}>Ruta 2 · Shaft B</text>
        {/* nodos */}
        {box('ispA', X.A, 40, 110, 'ISP A · 1 Gb/s')}
        {box('ispB', X.B, 40, 120, 'ISP B · 500 Mb/s')}
        {box('fwA', X.A, 100, 110, 'Firewall A')}
        {box('fwB', X.B, 100, 110, 'Firewall B')}
        {box('core1', X.A, 176, 110, 'Core chasis 1')}
        {box('core2', X.B, 176, 110, 'Core chasis 2')}
        {idfs.map((f) => (
          <g key={f.label}>
            <rect x={f.x - 65} y={300} width={130} height={34} rx={8} fill="#fff" stroke={floorsOk ? '#16A34A' : '#DC2626'} strokeWidth="2" />
            <text x={f.x} y={321} textAnchor="middle" fontSize="12" fontFamily="Inter, sans-serif" fill="#0F1412">{f.label}</text>
          </g>
        ))}
        {/* ruta 1 / ruta 2 caídas dibujadas en rojo */}
        {!up('route1') && idfs.map((f) => <line key={`x1${f.x}`} x1={X.A} y1={210} x2={f.x} y2={300} stroke="#DC2626" strokeWidth="2" strokeDasharray="3 5" />)}
        {!up('route2') && idfs.map((f) => <line key={`x2${f.x}`} x1={X.B} y1={210} x2={f.x} y2={300} stroke="#DC2626" strokeWidth="2" strokeDasharray="3 5" />)}
      </svg>

      <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className={`flex items-center gap-2 rounded-lg p-3 text-sm font-semibold ${floorsOk ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {floorsOk ? <CheckCircle2 className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
          {floorsOk ? 'Servicio en todos los pisos: OK' : 'Servicio en los pisos: CORTE'}
        </div>
        <div className={`flex items-center gap-2 rounded-lg p-3 text-sm font-semibold ${internetOk ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {internetOk ? <CheckCircle2 className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
          {internetOk ? 'Internet: OK' : 'Internet: CORTE'}
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm">
        {cuts.map((c) => <li key={c} className="font-semibold text-red-600">{c}</li>)}
        {!cuts.length && active.map((t) => <li key={t.key} className="text-muted"><b>{t.label}:</b> {messages[t.key]}</li>)}
        {!active.length && <li className="text-muted">Tumba un elemento para ver cómo se redirige el tráfico.</li>}
      </ul>
    </div>
  )
}
