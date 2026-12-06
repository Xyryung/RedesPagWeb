import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ eyebrow, title, subtitle, dark = false, center = false }: { eyebrow?: string; title: string; subtitle?: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-2 font-mono text-xs uppercase tracking-widest text-brand-light">{eyebrow}</p>}
      <h2 className={`text-3xl font-bold sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      <div className={`mt-3 h-1 w-16 rounded bg-brand-light ${center ? 'mx-auto' : ''}`} />
      {subtitle && <p className={`mt-4 text-lg ${dark ? 'text-gray-300' : 'text-muted'}`}>{subtitle}</p>}
    </Reveal>
  )
}

export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) { if (reduce) setN(value); return }
    const start = performance.now()
    const dur = 1400
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, reduce])

  return <span ref={ref}>{n.toLocaleString('en-US')}{suffix}</span>
}
