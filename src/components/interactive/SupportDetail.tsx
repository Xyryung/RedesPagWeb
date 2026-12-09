import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import Lightbox from '../Lightbox'
import riesgos from '../../assets/riesgos.png'

const responseTimes = [
  ['Crítica', 'Uno o más pisos sin servicio', '1 hora, 24/7', '4 horas', '8 horas'],
  ['Alta', 'Corte de una ruta de fibra o de un panel completo', '2 horas, 24/7', '8 horas', '24 horas'],
  ['Media', 'Falla en un enlace de oficina, cámara o lectora', '4 horas hábiles', 'Siguiente día hábil', '2 días hábiles'],
  ['Baja', 'Etiqueta dañada, cambio de patch cord, consulta', 'Siguiente día hábil', 'Programada', '5 días hábiles'],
]

const preventive = [
  ['Mensual', 'revisión remota de alarmas (caída de enlaces, consumo PoE y temperatura).'],
  ['Trimestral', 'inspección de los 21 cuartos y actualización de la hoja maestra de etiquetas.'],
  ['Semestral', 'recertificación con DSX-8000 del 5 % de los enlaces, repartidos en todos los pisos, y limpieza de conectores de fibra.'],
  ['Anual', 'medición de la red de tierra, inspección de sellos cortafuego e informe de capacidad.'],
]

const riskItem = [{ src: riesgos, code: 'RIESGOS', title: 'Mapa de calor de 24 riesgos por probabilidad e impacto' }]

export default function SupportDetail() {
  const [lb, setLb] = useState(false)

  return (
    <div className="mt-6 space-y-8">
      <div>
        <h4 className="mb-3 font-bold">Tiempos de respuesta</h4>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b text-left text-muted"><th className="py-2">Severidad</th><th>Ejemplo</th><th>Respuesta</th><th>En sitio</th><th>Solución</th></tr>
            </thead>
            <tbody>
              {responseTimes.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100 align-top">
                  <th className="py-2 pr-2 text-left font-semibold">{r[0]}</th>
                  <td className="pr-2">{r[1]}</td><td className="pr-2">{r[2]}</td><td className="pr-2">{r[3]}</td><td>{r[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h4 className="mb-3 font-bold">Plan preventivo</h4>
        <ul className="space-y-2 text-sm">
          {preventive.map(([k, v]) => (
            <li key={k} className="flex gap-2"><span className="tag shrink-0">{k}</span><span>{v[0].toUpperCase() + v.slice(1)}</span></li>
          ))}
        </ul>
      </div>

      <p className="flex gap-3 rounded-xl bg-brand-soft p-4 text-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
        <span><b>Garantía.</b> 25 años de garantía de sistema del fabricante sobre el cableado pasivo y 1 año de garantía de Gruppe 6 sobre la mano de obra. Todo enlace intervenido se vuelve a certificar para no perder la garantía.</span>
      </p>

      <div>
        <h4 className="mb-2 font-bold">Gestión de riesgos</h4>
        <p className="max-w-3xl text-sm text-muted">Antes de empezar evaluamos 24 riesgos técnicos, de seguridad, económicos y de instalación. Nueve son de nivel alto y ninguno es crítico; cada uno tiene una medida de mitigación y un responsable.</p>
        <button onClick={() => setLb(true)} className="mt-4 block overflow-hidden rounded-xl border border-gray-200 text-left transition hover:shadow-lg" aria-label="Ampliar el mapa de calor de riesgos">
          <img src={riesgos} alt="Mapa de calor de 24 riesgos por probabilidad e impacto" loading="lazy" className="w-full max-w-3xl" />
        </button>
      </div>
      {lb && <Lightbox items={riskItem} index={0} onChange={() => {}} onClose={() => setLb(false)} />}
    </div>
  )
}
