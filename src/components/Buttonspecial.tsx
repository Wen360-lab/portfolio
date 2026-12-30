import { motion } from 'motion/react'
import { FiArrowUpRight } from 'react-icons/fi'

interface ButtonProps {
  href: string
  children: string
  external?: boolean
}

export default function Buttonspecial({ href, children, external = false }: ButtonProps) {
  return (
    <div className="flex pt-2">
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-nav font-semibold text-teal border-2 border-teal shadow"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
         <FiArrowUpRight size={20} aria-hidden="true" />
      </motion.a>
    </div>
  )
}