import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

interface Props { to: number; decimals?: number; suffix?: string }

export default function Counter({ to, decimals = 0, suffix = '' }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVal(to); return }
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: setVal })
    return () => c.stop()
  }, [inView, to])

  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>
}
