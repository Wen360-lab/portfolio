import { motion } from 'motion/react'
const BASE = import.meta.env.BASE_URL

export default function Hero() {
  return (
    <section
      id="accueil" className="relative overflow-hidden px-6 py-6 md:py-24 text-center bg-cover bg-center m-8 rounded-2xl "
      style={{ backgroundImage: `url(${BASE}Images/color.svg)` }}
    >
      <div className="flex flex-col items-center">
        <motion.h1
          className="text-white text-shadow-2xs police"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
         Passionné de design et de code,<br className="hidden md:block" /> je suis à la frontière du développement <br /> web et du design graphique
        </motion.h1>
      </div>
    </section>
  )
}