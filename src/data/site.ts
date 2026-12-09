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

export const facts: { label: string; value: string; note?: string }[] = [
  { label: 'Plazo de ejecución', value: '60 días calendario' },
  { label: 'Nuestra oferta', value: 'USD 61,600.00 con ITBMS', note: 'USD 57,570.09 + 7 % de ITBMS · USD 125.71 por salida' },
  { label: 'Entrega', value: 'Día 53 de 60', note: '7 días de reserva antes del plazo' },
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
  { n: 7, title: 'Materiales y equipos', text: 'Lista técnica de 32 partidas de materiales de una sola marca, especificación de equipos activos y 28 tipos de herramienta.' },
  { n: 8, title: 'Presupuesto y cotización', text: 'Oferta de USD 61,600.00 con ITBMS: materiales, equipos, mano de obra, gastos, margen y cotización formal por partida.' },
  { n: 9, title: 'Plan de ejecución', text: '10 etapas, 3 cuadrillas y 14 personas; entrega el día 53 de 60, con ruta crítica e hitos de pago.' },
  { n: 10, title: 'Riesgos y mantenimiento', text: '24 riesgos evaluados (9 altos, ninguno crítico) con su mitigación, plan preventivo y correctivo con tiempos de respuesta.' },
  { n: 11, title: 'Informe técnico', text: 'Documento final que integra las 10 fases: introducción, desarrollo, conclusiones, bibliografía y anexos.' },
]

export const executionStats = [
  { value: 53, label: 'días hasta la entrega (de 60)' },
  { value: 3, label: 'cuadrillas en paralelo' },
  { value: 14, label: 'personas en obra' },
  { value: 26, label: 'actividades planificadas' },
]

export const milestones = [
  { name: 'Inicio', day: 'D1', deliverable: 'Acta de inicio', payment: '40 % de anticipo (USD 24,640.00)' },
  { name: 'Materiales en obra', day: 'D12', deliverable: 'Actas de recepción', payment: '' },
  { name: 'Avance del 50 %', day: 'D30', deliverable: '245 enlaces tendidos y backbone tendido', payment: '40 % contra avance (USD 24,640.00)' },
  { name: 'Certificación completa', day: 'D45', deliverable: '490 reportes Cat 6A y 480 hilos aprobados', payment: '' },
  { name: 'Entrega', day: 'D53', deliverable: 'As-built, garantía registrada y acta de recepción', payment: '20 % final (USD 12,320.00)' },
]
