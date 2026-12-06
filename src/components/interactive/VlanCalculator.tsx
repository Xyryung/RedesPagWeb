import { useState } from 'react'
import { motion } from 'framer-motion'

export default function VlanCalculator() {
  const [floor, setFloor] = useState(2)
  const [office, setOffice] = useState(3)

  const id = floor * 10 + office
  const idf = office === 1 || office === 4 ? 'A' : 'B'
  const idfName = `IDF-${String(floor).padStart(2, '0')}${idf}`
  const mgmt = `10.0.10.${floor * 10 + (idf === 'A' ? 1 : 2)}`
  const rows: [string, string][] = [
    ['VLAN', `VLAN ${1000 + id}`],
    ['Subred', `10.1.${id}.0/24`],
    ['Máscara · hosts', '255.255.255.0 · 254 hosts'],
    ['Puerta de enlace', `10.1.${id}.1`],
    ['IP estáticas', `10.1.${id}.2 a 10.1.${id}.49`],
    ['Rango DHCP', `10.1.${id}.50 a 10.1.${id}.250`],
    ['Libres', `10.1.${id}.251 a 10.1.${id}.254`],
    ['IDF que la atiende', idfName],
    ['IP de gestión del switch', mgmt],
  ]

  return (
    <div className="card">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vl-piso" className="mb-1 block text-sm font-medium">Piso</label>
          <select id="vl-piso" className="input" value={floor} onChange={(e) => setFloor(Number(e.target.value))}>
            {Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>Piso {i + 1}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="vl-of" className="mb-1 block text-sm font-medium">Oficina</label>
          <select id="vl-of" className="input" value={office} onChange={(e) => setOffice(Number(e.target.value))}>
            {[1, 2, 3, 4].map((o) => <option key={o} value={o}>Oficina {o}</option>)}
          </select>
        </div>
      </div>
      <motion.dl key={`${floor}-${office}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 grid gap-2 sm:grid-cols-2" aria-live="polite">
        {rows.map(([k, v], i) => (
          <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }} className={`rounded-lg border border-gray-200 p-3 ${i === 0 ? 'bg-brand-soft sm:col-span-2' : ''}`}>
            <dt className="text-xs text-muted">{k}</dt>
            <dd className={`font-mono ${i === 0 ? 'text-2xl font-medium text-brand' : 'text-sm'}`}>{v}</dd>
          </motion.div>
        ))}
      </motion.dl>
      <p className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-muted">Una oficina no puede comunicarse con otra; solo sale a Internet y a los servicios comunes (DNS, DHCP, telefonía).</p>
    </div>
  )
}
