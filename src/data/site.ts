import { Cable, ShieldCheck, TrendingUp, FileText } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const stats = [
  { value: 490, suffix: '', label: 'salidas de telecomunicaciones Cat 6A' },
  { value: 21, suffix: '', label: 'cuartos de telecomunicaciones (1 MDF + 20 IDF)' },
  { value: 2030, suffix: ' m', label: 'de fibra OM4 en backbone redundante' },
  { value: 48, suffix: '', label: 'VLAN para segmentar la red' },
  { value: 57, suffix: '', label: 'requisitos normativos evaluados, 0 incumplimientos' },
  { value: 25, suffix: ' años', label: 'de garantía de sistema del fabricante' },
]

export const facts = [
  { label: 'Plazo de ejecución', value: '60 días calendario' },
  { label: 'Precio de referencia del pliego', value: 'USD 61,600 (≈ USD 125.71 por salida)' },
  { label: 'Normas', value: 'ANSI/TIA-568, 569, 606, 607, 942-A e ISO/IEC 11801' },
  { label: 'Disponibilidad', value: 'Sin punto único de falla en las troncales' },
]

export const whyCards: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: 'Redundancia real', text: 'Dos rutas de fibra por IDF, core doble, firewalls en alta disponibilidad y dos proveedores de Internet.' },
  { icon: Cable, title: 'Certificado al 100 %', text: 'Cada uno de los 490 enlaces se certifica con Fluke DSX-8000; la fibra con Tier 1 y Tier 2 (OTDR).' },
  { icon: TrendingUp, title: 'Listo para crecer', text: '44 % a 54 % de capacidad libre en los paneles de cada IDF y cerca de 48 % de reserva en puertos de switch.' },
  { icon: FileText, title: 'Documentado de punta a punta', text: 'Etiquetado TIA-606, planos as-built en PDF y CAD y una hoja maestra que enlaza cada puerto con su reporte de prueba.' },
]

export const phases = [
  { n: 1, title: 'La empresa', text: 'Nombre, misión, visión, objetivos estratégicos y organigrama.' },
  { n: 2, title: 'Cómputo y arquitectura', text: '490 salidas, arquitectura MDF/IDF, estimado de materiales, presupuesto PoE y vacíos del pliego.' },
  { n: 3, title: 'Diagnóstico', text: '204 usuarios fijos, ≈ 470 dispositivos inalámbricos en hora pico, puntos por nivel, racks, canalizaciones y equipos.' },
  { n: 4, title: 'Diseño físico', text: '7 láminas de planos, nomenclatura TIA-606, código de colores, asignación de puertos y verificación de distancias.' },
  { n: 5, title: 'Diseño lógico', text: 'Topología de núcleo colapsado, switches, routers, servidores, VLAN, direccionamiento IP y conexión a Internet.' },
  { n: 6, title: 'Cumplimiento de normas', text: 'Matriz de 57 requisitos contra cinco normas, sin incumplimientos.' },
]
