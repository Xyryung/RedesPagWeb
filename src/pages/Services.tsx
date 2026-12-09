import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Cable, Network, Boxes, Layers, Phone, Video, Wifi, Globe, Zap, ShieldCheck, FileText, Wrench, Calculator, ClipboardList, Check, ChevronDown, BookOpen } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '../components/ui'
import PatchPanel from '../components/interactive/PatchPanel'
import FailoverSim from '../components/interactive/FailoverSim'
import VlanCalculator from '../components/interactive/VlanCalculator'
import { CctvChart, PoeChart } from '../components/interactive/Charts'
import ComplianceMatrix from '../components/interactive/ComplianceMatrix'
import LabelDecoder from '../components/interactive/LabelDecoder'
import QuoteSection from '../components/interactive/QuoteSection'
import SupportDetail from '../components/interactive/SupportDetail'
import { isp, proposalIncludes, vlanServices } from '../data/services'

interface Svc {
  id: string
  nav: string
  /** Título en lenguaje simple, para el cliente. */
  title: string
  /** Nombre técnico del servicio. */
  tech: string
  icon: LucideIcon
  /** Qué es, explicado sin jerga. */
  simple: string
  /** Qué gana el cliente. */
  benefits: string[]
  /** Descripción técnica (va dentro del detalle técnico). */
  desc: ReactNode
  brisas?: ReactNode
  items?: string[]
  extra?: ReactNode
}

const services: Svc[] = [
  {
    id: 'cableado', nav: 'Cableado', title: "Cableado de red para todo el edificio", tech: "Cableado estructurado Cat 6A", icon: Cable,
    simple: "Llevamos un cable de red a cada escritorio, teléfono, cámara y equipo que lo necesite, desde un cuarto central ordenado. Es la base sobre la que funciona todo lo demás.",
    benefits: ["Un solo tipo de cable sirve para computadoras, teléfonos y cámaras.", "Cada punto queda probado, etiquetado y listo para las tecnologías que vengan.", "Mover un puesto de trabajo es cambiar un cable, no romper paredes."],
    desc: 'Datos, voz y video sobre una sola infraestructura certificada. La voz también va en Cat 6A (con adaptador RJ-11 donde haga falta), lista para migrar a VoIP sin recablear.',
    brisas: '490 salidas (320 datos, 80 voz, 60 CCTV y acceso PoE, 8 lobby, 12 conferencias, 10 roof-top); 52 cajas de cable Cat 6A interior y 2 de exterior; 1,030 jacks (lado de salida y lado de panel); 43 patch panels; ningún enlace pasa de 50.5 m (límite normativo 90 m).',
    items: ['Salidas Cat 6A certificadas', 'Patch panels y jacks', 'Etiquetado en ambos extremos'],
    extra: (
      <>
        <h4 className="mb-3 mt-6 font-bold">Código de colores</h4>
        <PatchPanel />
      </>
    ),
  },
  {
    id: 'fibra', nav: 'Fibra', title: "Conexión principal entre pisos", tech: "Backbone de fibra óptica OM4 redundante", icon: Boxes,
    simple: "Los pisos se conectan entre sí con fibra óptica, que transporta mucha más información que el cobre. La instalamos por dos rutas distintas: si una se daña, la otra sigue funcionando.",
    benefits: ["Ningún piso se queda sin red por un cable cortado.", "Capacidad de sobra para crecer durante años sin recablear."],
    desc: 'Dos rutas físicas por IDF, cada una por un shaft distinto y hacia un chasis distinto del core.',
    brisas: '40 corridas de 12 hilos, 2,030 m de cable, corrida más larga de 81.5 m frente a los 400 m que permite 10GBASE-SR sobre OM4, con margen para migrar a 25G o 40G.',
  },
  {
    id: 'red', nav: 'Red lógica', title: "Diseño de la red", tech: "Red lógica: borde, core y acceso", icon: Network,
    simple: "Elegimos y configuramos los equipos que dirigen el tráfico: los que te protegen de Internet, los centrales y los de cada piso. Los equipos clave van en pareja, para que una falla no detenga la operación.",
    benefits: ["Un firewall protege la red de ataques que vienen de Internet.", "Si un equipo central falla, su pareja toma el control.", "En el detalle técnico puedes simular fallas y ver cómo responde la red."],
    desc: 'Topología jerárquica de núcleo colapsado: borde, core y acceso.',
    brisas: (
      <>
        <p className="mb-2 italic">Especificación de referencia: en esta oferta, los equipos activos los suministra el cliente.</p>
      <ul className="list-disc space-y-1 pl-5">
        <li><b>Borde:</b> 2 firewalls Fortinet FortiGate 200F en alta disponibilidad, NAT, SD-WAN, IPS y VPN.</li>
        <li><b>Core:</b> 2 Cisco Catalyst C9500-48Y4C en StackWise Virtual (un solo switch lógico, sin HSRP/VRRP).</li>
        <li><b>Acceso:</b> 21 Catalyst C9300 PoE+ (el IDF 10B lleva UPOE de 60 W para los AP Wi-Fi 6E del roof-top), cada uno con 2 enlaces de 10 Gb/s en EtherChannel, sin puertos bloqueados por STP.</li>
        <li><b>Servidores:</b> clúster de virtualización de 2 nodos, NVR de 48 TB útiles, NAS de respaldo y controlador inalámbrico Catalyst 9800-L.</li>
      </ul>
      </>
    ),
    extra: (
      <>
        <h4 className="mb-3 mt-6 font-bold">Simulador de fallas</h4>
        <FailoverSim />
      </>
    ),
  },
  {
    id: 'vlan', nav: 'VLAN e IP', title: "Redes separadas para cada uso", tech: "Segmentación VLAN y direccionamiento IP", icon: Layers,
    simple: "Dividimos una misma red física en varias redes independientes: una por oficina, otra para cámaras, otra para visitantes. Un inquilino no puede ver los equipos de otro.",
    benefits: ["Un problema en una red no se propaga a las demás.", "Los visitantes solo reciben Internet, nunca acceso a tus archivos."],
    desc: '8 VLAN de servicios del edificio y 40 VLAN de oficina, una por oficina, para aislar a cada inquilino.',
    extra: (
      <>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="border-b text-left text-muted"><th className="py-2">VLAN</th><th>Nombre</th><th>Subred</th><th>Uso</th></tr></thead>
            <tbody>
              {vlanServices.map((v) => (
                <tr key={v.vlan} className="border-b border-gray-100">
                  <td className="py-2 font-mono">{v.vlan}</td><td className="font-mono">{v.name}</td><td className="font-mono">{v.subnet}</td><td>{v.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h4 className="mb-3 mt-6 font-bold">Encuentra tu oficina</h4>
        <VlanCalculator />
      </>
    ),
  },
  {
    id: 'telefonia', nav: 'Telefonía', title: "Teléfonos por la red", tech: "Telefonía IP (VoIP)", icon: Phone,
    simple: "Los teléfonos usan la misma red que las computadoras, con prioridad para que las llamadas se escuchen claras aunque la red esté ocupada.",
    benefits: ["No hace falta una segunda red de cables solo para teléfonos.", "Extensiones, transferencias y conferencias desde una central virtual."],
    desc: 'Voz sobre IP en una VLAN dedicada y con calidad de servicio.',
    brisas: '80 salidas de voz, 82 extensiones (80 + teléfono de conferencia + recepción del lobby), central IP virtual con troncales SIP (≈ 16 canales simultáneos con concurrencia 1 a 5), VLAN de voz dedicada y QoS con DSCP EF.',
  },
  {
    id: 'cctv', nav: 'CCTV', title: "Cámaras y control de puertas", tech: "Videovigilancia (CCTV) y control de acceso", icon: Video,
    simple: "Instalamos cámaras y lectoras de tarjeta en una red aislada, sin salida a Internet ni acceso a las computadoras. Las grabaciones se guardan 30 días.",
    benefits: ["Nadie puede llegar a las cámaras desde la red de la oficina.", "Queda registro de quién abrió cada puerta y cuándo."],
    desc: 'Cámaras y lectoras en VLAN aisladas, sin ruta hacia la red de datos.',
    brisas: '60 puntos PoE: 35 cámaras IP y 25 lectoras o controladores de puerta. NVR de 64 canales con ≈ 48 TB útiles en RAID para 30 días de grabación continua.',
    extra: <div className="mt-4"><CctvChart /></div>,
  },
  {
    id: 'wifi', nav: 'Wi-Fi', title: "Wi-Fi para el personal y los visitantes", tech: "Red inalámbrica", icon: Wifi,
    simple: "Ubicamos los puntos de acceso para cubrir cada área: una red segura para el personal y otra para visitantes, que entran desde una página de bienvenida.",
    benefits: ["Todos los puntos se administran desde un solo controlador.", "La red de invitados está separada de la red de la empresa."],
    desc: 'Controlador centralizado, SSID corporativo (WPA3-Enterprise) e invitados (portal cautivo).',
    brisas: <><p className="mb-2 italic">Especificación de referencia: en esta oferta, los equipos activos los suministra el cliente.</p>Controlador Catalyst 9800-L, 4 AP interiores (lobby y conferencias) y 6 AP exteriores Wi-Fi 6E en el roof-top, más 2 radioenlaces punto a punto de respaldo. Opcional para el cliente: 1 AP de techo por oficina (40 salidas extra cotizadas aparte).</>,
  },
  {
    id: 'internet', nav: 'Internet', title: "Internet que no se cae", tech: "Conexión redundante con dos proveedores", icon: Globe,
    simple: "Contratamos dos proveedores de Internet que llegan al edificio por calles distintas. Si uno falla, el cambio al otro es automático.",
    benefits: ["No dependes de un solo proveedor.", "Nadie tiene que hacer nada cuando un proveedor falla."],
    desc: 'Dos proveedores por rutas civiles distintas con conmutación automática por SD-WAN.',
    extra: (
      <>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="border-b text-left text-muted"><th className="py-2">Parámetro</th><th>ISP A (principal)</th><th>ISP B (respaldo activo)</th></tr></thead>
            <tbody>{isp.map((r) => <tr key={r[0]} className="border-b border-gray-100"><th className="py-2 text-left font-medium">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">Demanda estimada: 40 oficinas × 20 Mb/s = 800 Mb/s.</p>
      </>
    ),
  },
  {
    id: 'poe', nav: 'PoE', title: "Energía para los equipos y respaldo", tech: "PoE y UPS", icon: Zap,
    simple: "Cámaras, teléfonos y puntos Wi-Fi reciben la electricidad por el mismo cable de red, sin enchufes extra. Baterías de respaldo (UPS) mantienen la red encendida durante los cortes de luz.",
    benefits: ["Menos tomacorrientes y menos obra eléctrica.", "La red sigue funcionando durante un corte de luz."],
    desc: 'Presupuesto de potencia PoE y UPS dimensionados por cuarto.',
    brisas: <><p className="mb-2 italic">Especificación de referencia: en esta oferta, los equipos activos los suministra el cliente.</p>Presupuesto PoE de ≈ 1.7 kW en total. UPS: 20 de 1.5 kVA (IDF), 1 de 3 kVA (red activa MDF) y 1 de 6 kVA (servidores).</>,
    extra: <div className="mt-4"><PoeChart /></div>,
  },
  {
    id: 'cumplimiento', nav: 'Normas', title: "Instalación probada y certificada", tech: "Certificación y cumplimiento normativo", icon: ShieldCheck,
    simple: "Al terminar, probamos cada cable con un equipo de certificación y te entregamos el reporte. Así sabes que la instalación cumple las normas internacionales, no solo que funciona hoy.",
    benefits: ["Un reporte de prueba por cada punto instalado.", "Cumplimiento revisado frente a cinco normas internacionales."],
    desc: '100 % de los enlaces certificados con Fluke DSX-8000; fibra con Tier 1 (pérdida de inserción) y Tier 2 (OTDR). Doble cumplimiento: Categoría 6A (TIA) y Clase EA (ISO).',
    extra: <div className="mt-4"><ComplianceMatrix /></div>,
  },
  {
    id: 'documentacion', nav: 'Documentación', title: "Todo etiquetado y documentado", tech: "Documentación y administración TIA-606", icon: FileText,
    simple: "Cada cable lleva una etiqueta en ambos extremos y recibes los planos de lo que se instaló. Cualquier técnico encuentra un punto en minutos.",
    benefits: ["Reparaciones y cambios más rápidos y más baratos.", "Planos en PDF y CAD, más una copia impresa."],
    desc: 'Etiquetas en ambos extremos, código de colores, registros as-built digitales (PDF y CAD) y físicos.',
    extra: <div className="mt-4"><LabelDecoder /></div>,
  },
  {
    id: 'soporte', nav: 'Soporte', title: "Mantenimiento y soporte", tech: "Monitoreo, mantenimiento y soporte remoto", icon: Wrench,
    simple: "Monitoreamos la red con alertas automáticas para actuar antes de que un problema afecte a los usuarios. Hacemos mantenimiento preventivo y te atendemos a distancia o en sitio.",
    benefits: ["Alertas por caídas de enlace, temperatura o consumo eléctrico.", "Respaldo diario de la configuración de los equipos."],
    desc: 'Mantenimiento preventivo y correctivo, monitoreo con Zabbix o LibreNMS (alarmas por caída de enlace, consumo PoE y temperatura), respaldo diario de configuraciones, VPN SSL/IPsec con doble factor para soporte remoto y procedimiento de actualización de registros tras cada movimiento o cambio.',
    extra: <SupportDetail />,
  },
]

const groups = [
  { title: 'Los cables', text: 'La base física: cable de cobre hasta cada puesto y fibra óptica entre pisos.', ids: ['cableado', 'fibra'] },
  { title: 'La red', text: 'Cómo se organizan y protegen los datos, y cómo sales a Internet.', ids: ['red', 'vlan', 'internet'] },
  { title: 'Lo que conectas', text: 'Teléfonos, cámaras, puertas y Wi-Fi sobre la misma red.', ids: ['telefonia', 'cctv', 'wifi'] },
  { title: 'Que siga funcionando', text: 'Energía de respaldo, pruebas, documentación y soporte.', ids: ['poe', 'cumplimiento', 'documentacion', 'soporte'] },
]

const glossary: [string, string][] = [
  ['Cat 6A', 'Cable de cobre para redes de hasta 10 Gb/s.'],
  ['Fibra óptica', 'Cable que transmite luz; une pisos y edificios.'],
  ['MDF / IDF', 'Cuarto principal de telecomunicaciones / cuarto de cada piso.'],
  ['VLAN', 'Red independiente dentro de la misma red física.'],
  ['PoE', 'Electricidad que viaja por el cable de red.'],
  ['AP', 'Punto de acceso: el equipo que emite el Wi-Fi.'],
]

function ServiceSection({ s, i, expandAll }: { s: Svc; i: number; expandAll: boolean }) {
  const [open, setOpen] = useState(expandAll)
  useEffect(() => setOpen(expandAll), [expandAll])
  const Icon = s.icon
  const panelId = `tec-${s.id}`
  return (
    <section id={s.id} className="border-b border-gray-100 py-14">
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand"><Icon aria-hidden="true" /></span>
          <div>
            <p className="font-mono text-xs text-brand-light">{String(i + 1).padStart(2, '0')} · {s.tech}</p>
            <h2 className="text-2xl font-bold sm:text-3xl">{s.title}</h2>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-lg">{s.simple}</p>
        <ul className="mt-4 max-w-3xl space-y-2">
          {s.benefits.map((b) => (
            <li key={b} className="flex gap-2 text-muted"><Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />{b}</li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
        >
          {open ? 'Ocultar detalle técnico' : 'Ver detalle técnico'}
          <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </Reveal>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="tec"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pt-5">
              <p className="max-w-3xl text-muted">{s.desc}</p>
              {s.items && (
                <ul className="mt-3 flex flex-wrap gap-2">{s.items.map((it) => <li key={it} className="tag !text-sm">{it}</li>)}</ul>
              )}
              {s.brisas && (
                <div className="mt-5 rounded-xl border-l-4 border-brand bg-gray-50 p-4 text-sm">
                  <p className="mb-1 font-semibold text-brand">En Brisas del Golf</p>
                  <div>{s.brisas}</div>
                </div>
              )}
              {s.extra}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const navItems = [...services.map((s) => ({ id: s.id, nav: s.nav })), { id: 'cotizar', nav: 'Cotizar' }]

export default function Services() {
  const [current, setCurrent] = useState('cableado')
  const [expandAll, setExpandAll] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => { const v = entries.find((e) => e.isIntersecting); if (v) setCurrent(v.target.id) },
      { rootMargin: '-120px 0px -65% 0px' },
    )
    navItems.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <>
      <section className="bg-brand-soft pb-12 pt-32">
        <div className="container-x">
          <h1 className="max-w-3xl text-4xl font-bold sm:text-5xl">Infraestructura de red de punta a punta</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">Todo lo que necesita un edificio para estar conectado: cables, red, Wi-Fi, cámaras y soporte. Cada servicio está explicado en palabras simples; los números y diagramas están en su detalle técnico.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#cotizar" className="btn btn-primary"><Calculator className="h-4 w-4" aria-hidden="true" /> Cotiza tu proyecto</a>
            <button type="button" onClick={() => setExpandAll((v) => !v)} aria-pressed={expandAll} className="btn border border-ink hover:bg-ink hover:text-white">
              {expandAll ? 'Ocultar todo el detalle técnico' : 'Mostrar todo el detalle técnico'}
            </button>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-x">
          <h2 className="text-2xl font-bold sm:text-3xl">Nuestros servicios en 30 segundos</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g, gi) => (
              <Reveal key={g.title} delay={gi * 0.06} className="card h-full">
                <h3 className="font-bold">{g.title}</h3>
                <p className="mt-1 text-sm text-muted">{g.text}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {g.ids.map((id) => {
                    const svc = services.find((x) => x.id === id)!
                    return <li key={id}><a href={`#${id}`} className="tag transition hover:bg-brand hover:text-white">{svc.nav}</a></li>
                  })}
                </ul>
              </Reveal>
            ))}
          </div>
          <details className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
            <summary className="flex cursor-pointer items-center gap-2 font-semibold"><BookOpen className="h-5 w-5 text-brand" aria-hidden="true" />Glosario rápido</summary>
            <dl className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {glossary.map(([t, d]) => (
                <div key={t}><dt className="inline font-mono font-semibold text-brand">{t}: </dt><dd className="inline text-muted">{d}</dd></div>
              ))}
            </dl>
          </details>
        </div>
      </section>

      <nav aria-label="Servicios" className="sticky top-14 z-40 border-b border-gray-200 bg-white/90 backdrop-blur md:top-14">
        <ul className="container-x flex gap-1 overflow-x-auto py-2">
          {navItems.map((n) => (
            <li key={n.id} className="shrink-0">
              <a href={`#${n.id}`} aria-current={current === n.id ? 'true' : undefined}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${current === n.id ? 'bg-brand text-white' : 'text-ink hover:bg-brand-soft'}`}>
                {n.nav}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x">
        {services.map((s, i) => <ServiceSection key={s.id} s={s} i={i} expandAll={expandAll} />)}
      </div>

      <section className="bg-ink py-16 text-white">
        <div className="container-x">
          <h2 className="text-3xl font-bold">¿Qué incluye una propuesta de Gruppe 6?</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {proposalIncludes.map((p) => (
              <li key={p} className="flex gap-3 rounded-xl border border-white/10 p-4"><ClipboardList className="h-5 w-5 shrink-0 text-brand-light" aria-hidden="true" />{p}</li>
            ))}
          </ul>
          <a href="#cotizar" className="btn btn-primary mt-8">Solicita tu evaluación</a>
        </div>
      </section>

      <section id="cotizar" className="bg-brand-soft py-16">
        <div className="container-x">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Cotizar</p>
          <h2 className="mt-1 text-3xl font-bold sm:text-4xl">Cotiza tu proyecto</h2>
          <p className="mb-8 mt-3 max-w-2xl text-muted">Elige el tipo de proyecto y la cantidad de salidas para ver un estimado referencial. La cotización formal llega después del levantamiento técnico.</p>
          <QuoteSection />
          <p className="mt-6 text-sm text-muted">¿Prefieres escribirnos directamente? Usa el <Link to="/#contacto" className="font-medium text-brand underline">formulario de contacto</Link>.</p>
        </div>
      </section>
    </>
  )
}
