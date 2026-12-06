import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Cable, Network, Boxes, Layers, Phone, Video, Wifi, Globe, Zap, ShieldCheck, FileText, Wrench, Calculator, ClipboardList } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '../components/ui'
import PatchPanel from '../components/interactive/PatchPanel'
import FailoverSim from '../components/interactive/FailoverSim'
import VlanCalculator from '../components/interactive/VlanCalculator'
import { CctvChart, PoeChart } from '../components/interactive/Charts'
import ComplianceMatrix from '../components/interactive/ComplianceMatrix'
import LabelDecoder from '../components/interactive/LabelDecoder'
import QuoteSection from '../components/interactive/QuoteSection'
import { isp, proposalIncludes, vlanServices } from '../data/services'

interface Svc {
  id: string
  nav: string
  title: string
  icon: LucideIcon
  desc: ReactNode
  brisas?: ReactNode
  items?: string[]
  extra?: ReactNode
}

const services: Svc[] = [
  {
    id: 'cableado', nav: 'Cableado', title: 'Cableado estructurado Cat 6A', icon: Cable,
    desc: 'Datos, voz y video sobre una sola infraestructura certificada. La voz también va en Cat 6A (con adaptador RJ-11 donde haga falta), lista para migrar a VoIP sin recablear.',
    brisas: '490 salidas (320 datos, 80 voz, 60 CCTV y acceso PoE, 8 lobby, 12 conferencias, 10 roof-top); 52 cajas de cable Cat 6A interior y 2 de exterior; 515 jacks; 43 patch panels; ningún enlace pasa de 50.5 m (límite normativo 90 m).',
    items: ['Salidas Cat 6A certificadas', 'Patch panels y jacks', 'Etiquetado en ambos extremos'],
    extra: (
      <>
        <h4 className="mb-3 mt-6 font-bold">Código de colores</h4>
        <PatchPanel />
      </>
    ),
  },
  {
    id: 'fibra', nav: 'Fibra', title: 'Backbone de fibra óptica OM4 redundante', icon: Boxes,
    desc: 'Dos rutas físicas por IDF, cada una por un shaft distinto y hacia un chasis distinto del core.',
    brisas: '40 corridas de 12 hilos, 2,030 m de cable, corrida más larga de 81.5 m frente a los 400 m que permite 10GBASE-SR sobre OM4, con margen para migrar a 25G o 40G.',
  },
  {
    id: 'red', nav: 'Red lógica', title: 'Diseño de red lógica', icon: Network,
    desc: 'Topología jerárquica de núcleo colapsado: borde, core y acceso.',
    brisas: (
      <ul className="list-disc space-y-1 pl-5">
        <li><b>Borde:</b> 2 firewalls Fortinet FortiGate 200F en alta disponibilidad, NAT, SD-WAN, IPS y VPN.</li>
        <li><b>Core:</b> 2 Cisco Catalyst C9500-48Y4C en StackWise Virtual (un solo switch lógico, sin HSRP/VRRP).</li>
        <li><b>Acceso:</b> 21 Catalyst C9300 PoE+ (el IDF 10B lleva UPOE de 60 W para los AP Wi-Fi 6E del roof-top), cada uno con 2 enlaces de 10 Gb/s en EtherChannel, sin puertos bloqueados por STP.</li>
        <li><b>Servidores:</b> clúster de virtualización de 2 nodos, NVR de 48 TB útiles, NAS de respaldo y controlador inalámbrico Catalyst 9800-L.</li>
      </ul>
    ),
    extra: (
      <>
        <h4 className="mb-3 mt-6 font-bold">Simulador de fallas</h4>
        <FailoverSim />
      </>
    ),
  },
  {
    id: 'vlan', nav: 'VLAN e IP', title: 'Segmentación VLAN y direccionamiento IP', icon: Layers,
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
    id: 'telefonia', nav: 'Telefonía', title: 'Telefonía IP', icon: Phone,
    desc: 'Voz sobre IP en una VLAN dedicada y con calidad de servicio.',
    brisas: '80 salidas de voz, 82 extensiones (80 + teléfono de conferencia + recepción del lobby), central IP virtual con troncales SIP (≈ 16 canales simultáneos con concurrencia 1 a 5), VLAN de voz dedicada y QoS con DSCP EF.',
  },
  {
    id: 'cctv', nav: 'CCTV', title: 'Videovigilancia (CCTV) y control de acceso', icon: Video,
    desc: 'Cámaras y lectoras en VLAN aisladas, sin ruta hacia la red de datos.',
    brisas: '60 puntos PoE: 35 cámaras IP y 25 lectoras o controladores de puerta. NVR de 64 canales con ≈ 48 TB útiles en RAID para 30 días de grabación continua.',
    extra: <div className="mt-4"><CctvChart /></div>,
  },
  {
    id: 'wifi', nav: 'Wi-Fi', title: 'Red inalámbrica', icon: Wifi,
    desc: 'Controlador centralizado, SSID corporativo (WPA3-Enterprise) e invitados (portal cautivo).',
    brisas: 'Controlador Catalyst 9800-L, 4 AP interiores (lobby y conferencias) y 6 AP exteriores Wi-Fi 6E en el roof-top, más 2 radioenlaces punto a punto de respaldo. Opcional para el cliente: 1 AP de techo por oficina (40 salidas extra cotizadas aparte).',
  },
  {
    id: 'internet', nav: 'Internet', title: 'Conexión a Internet redundante', icon: Globe,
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
    id: 'poe', nav: 'PoE', title: 'Energía PoE y respaldo', icon: Zap,
    desc: 'Presupuesto de potencia PoE y UPS dimensionados por cuarto.',
    extra: <div className="mt-4"><PoeChart /></div>,
  },
  {
    id: 'cumplimiento', nav: 'Normas', title: 'Certificación y cumplimiento normativo', icon: ShieldCheck,
    desc: '100 % de los enlaces certificados con Fluke DSX-8000; fibra con Tier 1 (pérdida de inserción) y Tier 2 (OTDR). Doble cumplimiento: Categoría 6A (TIA) y Clase EA (ISO).',
    extra: <div className="mt-4"><ComplianceMatrix /></div>,
  },
  {
    id: 'documentacion', nav: 'Documentación', title: 'Documentación y administración TIA-606', icon: FileText,
    desc: 'Etiquetas en ambos extremos, código de colores, registros as-built digitales (PDF y CAD) y físicos.',
    extra: <div className="mt-4"><LabelDecoder /></div>,
  },
  {
    id: 'soporte', nav: 'Soporte', title: 'Mantenimiento y soporte', icon: Wrench,
    desc: 'Mantenimiento preventivo y correctivo, monitoreo con Zabbix o LibreNMS (alarmas por caída de enlace, consumo PoE y temperatura), respaldo diario de configuraciones, VPN SSL/IPsec con doble factor para soporte remoto y procedimiento de actualización de registros tras cada movimiento o cambio.',
  },
]

const navItems = [...services.map((s) => ({ id: s.id, nav: s.nav })), { id: 'cotizar', nav: 'Cotizar' }]

export default function Services() {
  const [current, setCurrent] = useState('cableado')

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
          <p className="mt-4 max-w-2xl text-lg text-muted">Doce servicios que se apoyan entre sí, con datos reales de la propuesta para Brisas del Golf.</p>
          <a href="#cotizar" className="btn btn-primary mt-6"><Calculator className="h-4 w-4" aria-hidden="true" /> Cotiza tu proyecto</a>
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
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <section key={s.id} id={s.id} className="border-b border-gray-100 py-14">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand"><Icon aria-hidden="true" /></span>
                  <div>
                    <p className="font-mono text-xs text-brand-light">{String(i + 1).padStart(2, '0')}</p>
                    <h2 className="text-2xl font-bold sm:text-3xl">{s.title}</h2>
                  </div>
                </div>
                <p className="mt-4 max-w-3xl text-muted">{s.desc}</p>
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
              </Reveal>
            </section>
          )
        })}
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
