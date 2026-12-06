import { Link } from 'react-router-dom'
import logo from '../assets/logo-gruppe6.png'

export default function Footer() {
  return (
    <footer className="bg-ink text-gray-300">
      <div className="container-x grid gap-8 py-12 md:grid-cols-3">
        <div>
          <span className="inline-block rounded-lg bg-white p-2"><img src={logo} alt="Gruppe 6" className="h-9 w-auto" /></span>
          <p className="mt-4 italic text-gray-400">Conectamos espacios, impulsamos negocios.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Páginas</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-brand-light" to="/">Inicio</Link></li>
            <li><Link className="hover:text-brand-light" to="/nosotros">Nosotros</Link></li>
            <li><Link className="hover:text-brand-light" to="/servicios">Servicios</Link></li>
            <li><Link className="hover:text-brand-light" to="/proyectos">Proyectos</Link></li>
          </ul>
        </nav>
        <p className="text-sm text-gray-400">
          Proyecto académico, Universidad Tecnológica de Panamá, FISC, Redes, grupo 1IL143, facilitador Ibrain Lin.
          <span className="mt-2 block">Gruppe 6, sus clientes y sus proyectos son ficticios y forman parte de un ejercicio académico.</span>
        </p>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">© 2026 Gruppe 6</div>
    </footer>
  )
}
