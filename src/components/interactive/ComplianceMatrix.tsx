import { Fragment, useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import { ChevronDown } from 'lucide-react'
import { norms, statusInfo } from '../../data/services'

type Status = keyof typeof statusInfo
const statuses = Object.keys(statusInfo) as Status[]
const countKey: Record<Status, 'cumple' | 'supuesto' | 'obra'> = { cumple: 'cumple', supuesto: 'supuesto', obra: 'obra' }

export default function ComplianceMatrix() {
  const [normFilter, setNormFilter] = useState('todas')
  const [statusFilter, setStatusFilter] = useState<Status | 'todos'>('todos')
  const [open, setOpen] = useState<string | null>(null)

  const donut = statuses.map((s) => ({ name: statusInfo[s].label, value: norms.reduce((a, n) => a + n[countKey[s]], 0), color: statusInfo[s].color }))
  const rows = norms.filter((n) => (normFilter === 'todas' || n.norma === normFilter) && (statusFilter === 'todos' || n[countKey[statusFilter]] > 0))

  return (
    <div className="card">
      <div className="grid items-center gap-4 md:grid-cols-[220px_1fr]">
        <div className="relative mx-auto h-52 w-52" role="img" aria-label="29 cumplen, 10 cumplen con supuesto, 18 se verifican en obra">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={donut} dataKey="value" innerRadius="62%" outerRadius="95%" paddingAngle={2}>
                {donut.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="font-display text-3xl font-bold">57</p>
            <p className="text-xs text-muted">requisitos · 0 incumplimientos</p>
          </div>
        </div>
        <ul className="space-y-2 text-sm">
          {donut.map((d) => (
            <li key={d.name} className="flex items-center gap-3"><span className="h-3 w-3 rounded-full" style={{ background: d.color }} /><span className="flex-1">{d.name}</span><b className="font-mono">{d.value}</b></li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="nf" className="mb-1 block text-xs text-muted">Norma</label>
          <select id="nf" className="input !w-auto" value={normFilter} onChange={(e) => setNormFilter(e.target.value)}>
            <option value="todas">Todas</option>
            {norms.map((n) => <option key={n.norma} value={n.norma}>{n.norma}</option>)}
          </select>
        </div>
        <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-2">
          {(['todos', ...statuses] as const).map((s) => (
            <button key={s} aria-pressed={statusFilter === s} onClick={() => setStatusFilter(s)}
              className={`rounded-full border px-3 py-1.5 text-sm ${statusFilter === s ? 'border-ink bg-ink text-white' : 'border-gray-300'}`}>
              {s === 'todos' ? 'Todos' : statusInfo[s].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b text-left text-muted">
              <th className="py-2">Norma</th><th>Req.</th><th>Cumple</th><th>Con supuesto</th><th>En obra</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((n) => {
              const isOpen = open === n.norma
              const ex = n.ejemplos.filter((e) => statusFilter === 'todos' || e[2] === statusFilter)
              return (
                <Fragment key={n.norma}>
                  <tr className="border-b border-gray-100">
                    <td className="py-2">
                      <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : n.norma)} className="flex items-center gap-2 text-left font-medium hover:text-brand">
                        <ChevronDown className={`h-4 w-4 transition ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />{n.norma}
                      </button>
                    </td>
                    <td className="font-mono">{n.total}</td>
                    <td className="font-mono" style={{ color: statusInfo.cumple.color }}>{n.cumple}</td>
                    <td className="font-mono" style={{ color: statusInfo.supuesto.color }}>{n.supuesto}</td>
                    <td className="font-mono" style={{ color: statusInfo.obra.color }}>{n.obra}</td>
                  </tr>
                  {isOpen && (
                    <tr key={`${n.norma}-ex`}>
                      <td colSpan={5} className="bg-gray-50 p-3">
                        <ul className="space-y-2">
                          {ex.map(([code, text, st]) => (
                            <li key={code} className="flex flex-wrap items-center gap-2">
                              <span className="tag">{code}</span><span className="flex-1">{text}</span>
                              <span className="rounded-full px-2 py-0.5 text-xs font-medium text-white" style={{ background: statusInfo[st].color }}>{statusInfo[st].label}</span>
                            </li>
                          ))}
                          {!ex.length && <li className="text-muted">Sin ejemplos destacados para este estado.</li>}
                        </ul>
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
            <tr className="font-semibold"><td className="py-2">Total</td><td className="font-mono">57</td><td className="font-mono">29</td><td className="font-mono">10</td><td className="font-mono">18</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
