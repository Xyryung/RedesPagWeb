import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'

export interface LightboxItem { src: string; code: string; title: string }

export default function Lightbox({ items, index, onClose, onChange }: { items: LightboxItem[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const [scale, setScale] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null)
  const pinch = useRef<{ d: number; s: number } | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]

  const reset = useCallback(() => { setScale(1); setPos({ x: 0, y: 0 }) }, [])
  const go = useCallback((d: number) => { onChange((index + d + items.length) % items.length); reset() }, [index, items.length, onChange, reset])
  const zoom = (d: number) => setScale((s) => { const n = Math.min(5, Math.max(1, s + d)); if (n === 1) setPos({ x: 0, y: 0 }); return n })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === '+' || e.key === '=') zoom(0.5)
      else if (e.key === '-') zoom(-0.5)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [go, onClose])

  const dist = (t: React.TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)

  return (
    <div role="dialog" aria-modal="true" aria-label={`${item.code} ${item.title}`} className="fixed inset-0 z-[100] flex flex-col bg-black/90">
      <div className="flex items-center justify-between p-4 text-white">
        <p><span className="font-mono text-brand-light">{item.code}</span> · {item.title}</p>
        <div className="flex gap-2">
          <button aria-label="Alejar" className="rounded-full p-2 hover:bg-white/10" onClick={() => zoom(-0.5)}><ZoomOut /></button>
          <button aria-label="Acercar" className="rounded-full p-2 hover:bg-white/10" onClick={() => zoom(0.5)}><ZoomIn /></button>
          <button ref={closeRef} aria-label="Cerrar" className="rounded-full p-2 hover:bg-white/10" onClick={onClose}><X /></button>
        </div>
      </div>
      <div
        className="relative flex flex-1 touch-none select-none items-center justify-center overflow-hidden"
        onWheel={(e) => zoom(e.deltaY < 0 ? 0.3 : -0.3)}
        onMouseDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y } }}
        onMouseMove={(e) => { if (drag.current && scale > 1) setPos({ x: drag.current.px + e.clientX - drag.current.x, y: drag.current.py + e.clientY - drag.current.y }) }}
        onMouseUp={() => { drag.current = null }}
        onMouseLeave={() => { drag.current = null }}
        onTouchStart={(e) => {
          if (e.touches.length === 2) pinch.current = { d: dist(e.touches), s: scale }
          else drag.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, px: pos.x, py: pos.y }
        }}
        onTouchMove={(e) => {
          if (e.touches.length === 2 && pinch.current) setScale(Math.min(5, Math.max(1, pinch.current.s * (dist(e.touches) / pinch.current.d))))
          else if (drag.current && scale > 1) setPos({ x: drag.current.px + e.touches[0].clientX - drag.current.x, y: drag.current.py + e.touches[0].clientY - drag.current.y })
        }}
        onTouchEnd={() => { drag.current = null; pinch.current = null }}
      >
        <img
          src={item.src}
          alt={`${item.code}: ${item.title}`}
          draggable={false}
          className="max-h-full max-w-full object-contain"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`, cursor: scale > 1 ? 'grab' : 'default' }}
        />
        <button aria-label="Anterior" className="absolute left-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => go(-1)}><ChevronLeft /></button>
        <button aria-label="Siguiente" className="absolute right-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => go(1)}><ChevronRight /></button>
      </div>
    </div>
  )
}
