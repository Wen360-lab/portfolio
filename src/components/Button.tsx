import { motion } from 'motion/react'
import { FiDownload } from "react-icons/fi";

interface ButtonProps {
  href: string
  children: string
  download?: boolean
}

export default function Button({ href, children, download = false }: ButtonProps) {
  return (
    <div className="flex pt-2">
      <motion.a
        href={href}
        download={download}
        className="flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-nav font-semibold text-white bg-accent shadow"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
        <FiDownload size={20} aria-hidden="true" />
      </motion.a>
    </div>
  )
}