import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  external?: boolean
  download?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}

export default function Button({ children, href, onClick, variant = 'primary', external, download, type = 'button', disabled, className = '' }: Props) {
  const base =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60 '
  const style =
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-blue-500'
      : 'border border-edge bg-panel text-slate-200 hover:border-accent/60 hover:text-white'
  const cls = base + style + ' ' + className
  const anim = { whileHover: { y: -2 }, whileTap: { scale: 0.98 } }

  if (href) {
    return (
      <motion.a
        {...anim}
        href={href}
        className={cls}
        download={download ? '' : undefined}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </motion.a>
    )
  }
  return (
    <motion.button {...anim} type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </motion.button>
  )
}
