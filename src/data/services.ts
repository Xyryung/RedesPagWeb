export type ServiceKey = 'datos' | 'voz' | 'cctv' | 'ap' | 'backbone'

export const serviceColors: Record<ServiceKey, { label: string; color: string }> = {
  datos: { label: 'Datos', color: '#2563EB' },
  voz: { label: 'Voz', color: '#16A34A' },
  cctv: { label: 'CCTV y acceso', color: '#7C3AED' },
  ap: { label: 'AP y roof-top', color: '#F97316' },
  backbone: { label: 'Backbone', color: '#06B6D4' },
}

export interface PortInfo { label: string; service: string; dest: string; len: string }

export const idf01A: Record<number, PortInfo> = {
  1: { label: '01A-A01', service: 'Datos', dest: 'Of. 101 Puesto 1', len: '36.2' },
  2: { label: '01A-A02', service: 'Datos', dest: 'Of. 101 Puesto 2', len: '32.7' },
  3: { label: '01A-A03', service: 'Datos', dest: 'Of. 101 Puesto 3', len: '29.2' },
  4: { label: '01A-A04', service: 'Datos', dest: 'Of. 101 Puesto 4', len: '25.7' },
  5: { label: '01A-A05', service: 'Datos', dest: 'Of. 101 Sala de reuniones (pantalla)', len: '34.2' },
  6: { label: '01A-A06', service: 'Datos', dest: 'Of. 101 Sala de reuniones (mesa)', len: '34.2' },
  7: { label: '01A-A07', service: 'Datos', dest: 'Of. 101 Recepción', len: '22.7' },
  8: { label: '01A-A08', service: 'Datos', dest: 'Of. 101 Impresora / multifuncional', len: '25.3' },
  9: { label: '01A-A09', service: 'Voz', dest: 'Of. 101 Recepción', len: '23.4' },
  10: { label: '01A-A10', service: 'Voz', dest: 'Of. 101 Puesto 1 (jefatura)', len: '35.5' },
  21: { label: '01A-A21', service: 'CCTV', dest: 'Cámara pasillo oeste', len: '27.0' },
  22: { label: '01A-A22', service: 'Acceso', dest: 'Lectora puerta IDF-A', len: '13.0' },
  23: { label: '01A-A23', service: 'Libre', dest: 'Reserva para crecimiento', len: '—' },
  24: { label: '01A-A24', service: 'Libre', dest: 'Reserva para crecimiento', len: '—' },
}
// Puertos 11 a 20: oficina 104, mismas longitudes y destinos que los puertos 1 a 10.
for (let p = 11; p <= 20; p++) {
  const base = idf01A[p - 10]
  idf01A[p] = { ...base, label: `01A-A${p}`, dest: base.dest.replace('Of. 101', 'Of. 104') }
}

export const portService = (p: number): ServiceKey | 'libre' => {
  if ((p >= 1 && p <= 8) || (p >= 11 && p <= 18)) return 'datos'
  if ([9, 10, 19, 20].includes(p)) return 'voz'
  if (p === 21 || p === 22) return 'cctv'
  return 'libre'
}

export const vlanServices = [
  { vlan: '10', name: 'GESTION', subnet: '10.0.10.0/24', use: 'Administración de switches, AP, firewalls, UPS' },
  { vlan: '20', name: 'SERVIDORES', subnet: '10.0.20.0/24', use: 'Clúster, NVR, respaldo, controlador inalámbrico' },
  { vlan: '30', name: 'VOZ', subnet: '10.0.30.0/24', use: 'Teléfonos IP (80 puntos)' },
  { vlan: '40', name: 'CCTV', subnet: '10.0.40.0/24', use: 'Cámaras IP y NVR, sin salida a Internet' },
  { vlan: '41', name: 'ACCESO', subnet: '10.0.41.0/24', use: 'Lectoras y controladoras, sin salida a Internet' },
  { vlan: '50', name: 'WIFI-CORP', subnet: '10.0.50.0/23', use: 'Wi-Fi corporativo WPA3-Enterprise (802.1X)' },
  { vlan: '60', name: 'INVITADOS', subnet: '10.0.60.0/22', use: 'Wi-Fi de invitados con portal cautivo, solo Internet' },
  { vlan: '70', name: 'AREAS-COMUNES', subnet: '10.0.70.0/24', use: 'Lobby y sala de conferencias' },
  { vlan: '999', name: 'NATIVA', subnet: '—', use: 'VLAN nativa de troncales, sin equipos' },
  { vlan: '1011 a 1104', name: 'OFICINA-pp-o', subnet: '10.1.11.0/24 a 10.1.104.0/24', use: 'Una por oficina' },
]

export const cctvZones = [
  { zona: 'Pisos 1 a 10', camaras: 20, lectoras: 20 },
  { zona: 'Planta baja', camaras: 4, lectoras: 2 },
  { zona: 'MDF', camaras: 1, lectoras: 1 },
  { zona: 'Estac. S1', camaras: 5, lectoras: 2 },
  { zona: 'Estac. S2', camaras: 5, lectoras: 0 },
]

export const isp = [
  ['Medio', 'Fibra óptica dedicada', 'Fibra óptica dedicada'],
  ['Ancho de banda', '1 Gb/s simétrico', '500 Mb/s simétrico'],
  ['IP públicas', 'Bloque /29', 'Bloque /30'],
  ['Acometida', 'Entrada norte', 'Entrada sur, por ruta civil distinta'],
  ['Tráfico', 'Datos de oficinas, VPN, publicaciones', 'Invitados y desborde; todo si cae ISP A'],
]

export const poe = [
  { name: 'Teléfonos IP', qty: 80, unit: 7, watts: 560, color: '#16A34A' },
  { name: 'Cámaras', qty: 35, unit: 15, watts: 525, color: '#7C3AED' },
  { name: 'Lectoras', qty: 25, unit: 10, watts: 250, color: '#2563EB' },
  { name: 'Access points', qty: 10, unit: 30, watts: 300, color: '#F97316' },
  { name: 'Radioenlaces', qty: 2, unit: 25, watts: 50, color: '#06B6D4' },
]

export interface NormRow { norma: string; total: number; cumple: number; supuesto: number; obra: number; ejemplos: [string, string, 'cumple' | 'supuesto' | 'obra'][] }

export const norms: NormRow[] = [
  { norma: 'TIA/EIA-568 (568.0-E, 568.1-E, 568.2-E)', total: 14, cumple: 9, supuesto: 1, obra: 4, ejemplos: [
    ['568-02', 'Enlace permanente máximo de 90 m, canal de 100 m', 'obra'],
    ['568-06', 'Asignación T568A uniforme en todo el edificio', 'cumple'],
    ['568-14', 'Sin puntos de consolidación', 'cumple'] ] },
  { norma: 'TIA/EIA-569 (569-E)', total: 13, cumple: 3, supuesto: 5, obra: 5, ejemplos: [
    ['569-03', 'Al menos un cuarto de telecom por piso → 2 IDF por piso', 'cumple'],
    ['569-11', 'Sellado cortafuego de toda penetración', 'obra'] ] },
  { norma: 'TIA/EIA-606 (606-D)', total: 10, cumple: 7, supuesto: 0, obra: 3, ejemplos: [
    ['606-01', 'Administración Clase 2 (un edificio, un MDF, 20 IDF)', 'cumple'] ] },
  { norma: 'ISO/IEC 11801 (2017)', total: 9, cumple: 5, supuesto: 1, obra: 3, ejemplos: [
    ['11801-05', 'Clasificación ambiental MICE (oficinas M1I1C1, roof-top como exterior)', 'supuesto'] ] },
  { norma: 'ANSI/TIA-607 (607-E)', total: 11, cumple: 5, supuesto: 3, obra: 3, ejemplos: [
    ['607-02', 'Barra secundaria en cada cuarto (20 SBB)', 'cumple'],
    ['607-09', 'Continuidad y resistencia de tierra ≤ 5 Ω', 'obra'] ] },
]

export const statusInfo = {
  cumple: { label: 'Cumple', color: '#16A34A' },
  supuesto: { label: 'Cumple con supuesto', color: '#D97706' },
  obra: { label: 'Se verifica en obra', color: '#2563EB' },
} as const

export const labelExamples = ['05A-A12', '00M/05A-R2', '00M/05A-R2.03', 'TGB-05A', 'FS-B-05']

export const proposalIncludes = [
  'Memoria descriptiva con normas citadas',
  'Planos y láminas',
  'Cronograma con ruta crítica (4 cuadrillas de 3 técnicos, ≈ 14 puntos por día)',
  'Desglose económico por partida',
  'Plan de certificación',
  'Garantía de 25 años y SLA de soporte',
]

/** Precio de referencia del pliego: USD 61,600 / 490 salidas. */
export const REF_PRICE_PER_OUTLET = 61600 / 490

export const quoteProjectTypes = [
  'Cableado estructurado',
  'Diseño de red',
  'Certificación',
  'Mantenimiento y soporte',
  'Otro',
]

export const quoteAddons = [
  'Backbone de fibra OM4 redundante',
  'Diseño de red lógica y VLAN',
  'Telefonía IP',
  'Videovigilancia y control de acceso',
  'Red inalámbrica',
  'Certificación y documentación TIA-606',
  'Mantenimiento y soporte',
]
