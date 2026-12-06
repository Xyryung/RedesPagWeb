import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo-gruppe6.png'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/proyectos', label: 'Proyectos' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition hover:text-brand ${isActive ? 'text-brand' : 'text-ink'}`

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'bg-white/80 shadow-sm backdrop-blur-md' : 'bg-white/60 backdrop-blur-sm'}`}>
      <nav className={`container-x flex items-center justify-between transition-all ${scrolled ? 'h-14' : 'h-20'}`} aria-label="Principal">
        <Link to="/" aria-label="Gruppe 6, inicio" onClick={() => setOpen(false)}>
          <img src={logo} alt="Gruppe 6" className={`w-auto transition-all ${scrolled ? 'h-8' : 'h-11'}`} />
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>{l.label}</NavLink>
          ))}
          <Link to="/#contacto" className="btn btn-primary !py-2">Contáctanos</Link>
        </div>
        <button
          className="rounded-lg p-2 md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }} className="block">
              {open ? <X /> : <Menu />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gray-200 bg-white md:hidden"
          >
            <div className="container-x flex flex-col gap-4 py-4">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink>
              ))}
              <Link to="/#contacto" className="btn btn-primary" onClick={() => setOpen(false)}>Contáctanos</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
