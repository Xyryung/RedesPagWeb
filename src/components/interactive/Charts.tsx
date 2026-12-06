import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { cctvZones, poe } from '../../data/services'

export function CctvChart() {
  return (
    <div className="card">
      <div className="h-72" role="img" aria-label="Gráfica de barras apiladas de cámaras y lectoras por zona">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={cctvZones}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="zona" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="camaras" name="Cámaras" stackId="a" fill="#7C3AED" />
            <Bar dataKey="lectoras" name="Lectoras" stackId="a" fill="#2563EB" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <table className="mt-4 w-full text-sm">
        <caption className="sr-only">Cámaras y lectoras por zona</caption>
        <thead><tr className="border-b text-left text-muted"><th className="py-1">Zona</th><th>Cámaras</th><th>Lectoras</th></tr></thead>
        <tbody>
          {cctvZones.map((z) => <tr key={z.zona} className="border-b border-gray-100"><td className="py-1">{z.zona}</td><td>{z.camaras}</td><td>{z.lectoras}</td></tr>)}
          <tr className="font-semibold"><td className="py-1">Total</td><td>35</td><td>25</td></tr>
        </tbody>
      </table>
    </div>
  )
}

export function PoeChart() {
  const [active, setActive] = useState<number | null>(null)
  const total = poe.reduce((s, p) => s + p.watts, 0)
  const sel = active !== null ? poe[active] : null

  return (
    <div className="card grid items-center gap-6 md:grid-cols-2">
      <div className="relative h-64" role="img" aria-label="Gráfica de dona del presupuesto PoE">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={poe} dataKey="watts" nameKey="name" innerRadius="60%" outerRadius="90%" paddingAngle={2} onMouseEnter={(_, i) => setActive(i)} onMouseLeave={() => setActive(null)}>
              {poe.map((p, i) => <Cell key={p.name} fill={p.color} opacity={active === null || active === i ? 1 : 0.4} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {sel ? (
            <>
              <p className="text-xs text-muted">{sel.name}</p>
              <p className="font-mono text-sm">{sel.qty} × {sel.unit} W</p>
              <p className="font-display text-2xl font-bold">{sel.watts} W</p>
            </>
          ) : (
            <>
              <p className="font-display text-3xl font-bold">≈ 1.7 kW</p>
              <p className="text-xs text-muted">{total} W en total</p>
            </>
          )}
        </div>
      </div>
      <div>
        <ul className="space-y-1">
          {poe.map((p, i) => (
            <li key={p.name}>
              <button onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-sm hover:bg-gray-50">
                <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                <span className="flex-1">{p.name}</span>
                <span className="font-mono text-muted">{p.qty} × {p.unit} W = {p.watts} W</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-lg bg-brand-soft p-3 text-sm">El IDF con más carga (piso 10) usa ≈ 0.17 kW, muy por debajo de la capacidad de un switch PoE+ de 48 puertos.</p>
        <p className="mt-3 text-sm text-muted">UPS: 20 de 1.5 kVA (IDF), 1 de 3 kVA (red activa MDF), 1 de 6 kVA (servidores).</p>
      </div>
    </div>
  )
}
