export interface Level {
  id: string
  name: string
  servedBy: string
  data: number
  voice: number
  cctv: number
  others: number
  othersNote?: string
  total: string
  extra?: string
  kind: 'roof' | 'office' | 'ground' | 'basement'
}

const office = (n: number): Level => ({
  id: `p${n}`,
  name: `Piso ${n}`,
  servedBy: `IDF-${String(n).padStart(2, '0')}A e IDF-${String(n).padStart(2, '0')}B`,
  data: 32,
  voice: 8,
  cctv: 4,
  others: 0,
  total: n === 10 ? '44 (+10 del roof)' : '44',
  extra: '4 oficinas por piso, 2 IDF (A al norte, B al sur), enlace más largo 36.2 m.',
  kind: 'office',
})

export const levels: Level[] = [
  { id: 'roof', name: 'Roof-top', servedBy: 'IDF-10A / 10B', data: 0, voice: 0, cctv: 0, others: 10, othersNote: '6 AP exteriores, 2 radioenlaces PtP, 2 reservas', total: '10', kind: 'roof' },
  ...[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(office),
  { id: 'pb', name: 'Planta baja', servedBy: 'MDF', data: 0, voice: 0, cctv: 8, others: 20, othersNote: 'lobby 8, conferencias 12', total: '28', extra: 'MDF de 37.5 m² con 3 racks 42U, climatización 24/7, detección y supresión de incendio, control de acceso (TIA-942-A).', kind: 'ground' },
  { id: 's1', name: 'Estacionamiento S1', servedBy: 'MDF', data: 0, voice: 0, cctv: 7, others: 0, total: '7', kind: 'basement' },
  { id: 's2', name: 'Estacionamiento S2', servedBy: 'MDF', data: 0, voice: 0, cctv: 5, others: 0, total: '5', kind: 'basement' },
]
