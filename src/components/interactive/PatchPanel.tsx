import { useState } from 'react'
import { idf01A, portService, serviceColors } from '../../data/services'
import type { ServiceKey } from '../../data/services'

const keys = Object.keys(serviceColors) as ServiceKey[]

export default function PatchPanel() {
  const [svc, setSvc] = useState<ServiceKey>('datos')
  const [hover, setHover] = useState<number | null>(null)
  const color = serviceColors[svc].color
  const info = hover ? idf01A[hover] : null

  const colorOf = (p: number) => {
    if (svc === 'ap') return color
    if (svc === 'backbone') return '#E5E7EB'
    return portService(p) === svc ? color : '#E5E7EB'
  }

  return (
    <div className="card">
      <div role="radiogroup" aria-label="Servicio a resaltar" className="mb-4 flex flex-wrap gap-2">
        {keys.map((k) => (
          <button
            key={k}
            role="radio"
            aria-checked={svc === k}
            onClick={() => setSvc(k)}
            className="rounded-full border px-4 py-1.5 text-sm font-medium transition"
            style={svc === k ? { background: serviceColors[k].color, borderColor: serviceColors[k].color, color: '#fff' } : { borderColor: '#D1D5DB' }}
          >
            {serviceColors[k].label}
          </button>
        ))}
      </div>

      {svc === 'backbone' ? (
        <svg viewBox="0 0 560 120" className="w-full rounded-lg bg-ink" role="img" aria-label="Bandeja óptica con 12 puertos LC en aqua">
          <text x="14" y="22" fontSize="11" fill="#9CA3AF" fontFamily="JetBrains Mono, monospace">BANDEJA ÓPTICA LC · OM4</text>
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={20 + i * 44} y={44} width={34} height={44} rx={5} fill="#06B6D4" />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 560 170" className="w-full rounded-lg bg-ink" role="group" aria-label="Patch panel de 24 puertos del IDF-01A">
          <text x="14" y="20" fontSize="11" fill="#9CA3AF" fontFamily="JetBrains Mono, monospace">PATCH PANEL 24 PUERTOS · IDF-01A{svc === 'ap' ? ' (referencia: panel B del piso 10)' : ''}</text>
          {Array.from({ length: 24 }, (_, i) => {
            const p = i + 1
            const row = i < 12 ? 0 : 1
            const x = 20 + (i % 12) * 44
            const y = 38 + row * 62
            const pi = idf01A[p]
            return (
              <g
                key={p}
                tabIndex={0}
                role="img"
                aria-label={pi ? `${pi.label}, ${pi.service}, ${pi.dest}, ${pi.len} m` : `Puerto ${p}`}
                onMouseEnter={() => setHover(p)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(p)}
                onBlur={() => setHover(null)}
              >
                <rect x={x} y={y} width={34} height={36} rx={5} fill={colorOf(p)} stroke={hover === p ? '#fff' : 'none'} strokeWidth={2} />
                <text x={x + 17} y={y + 22} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#0F1412">{p}</text>
              </g>
            )
          })}
        </svg>
      )}

      <div className="mt-3 min-h-[3.5rem] rounded-lg bg-gray-50 p-3 text-sm" aria-live="polite">
        {svc === 'backbone' ? (
          <p>Backbone de fibra OM4: las bandejas ópticas con conectores LC reciben las dos rutas de cada IDF.</p>
        ) : svc === 'ap' ? (
          <p>AP y roof-top: se concentran en el panel B del piso 10. Aquí se muestra el panel completo como referencia.</p>
        ) : info ? (
          <p><span className="tag">{info.label}</span> · {info.service} → {info.dest} · {info.len} m</p>
        ) : (
          <p className="text-muted">Pasa el cursor o enfoca un puerto para ver su etiqueta TIA-606 y destino.</p>
        )}
      </div>
    </div>
  )
}
