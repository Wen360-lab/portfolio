import { useState } from 'react'
import { motion } from 'motion/react'
import { FiDownload, FiArrowUpRight } from 'react-icons/fi'
import { HiXMark, HiBars2 } from "react-icons/hi2";
import ThemeToggle from './ThemeToggle'


const BASE = import.meta.env.BASE_URL

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="sticky top-0 z-50">
      <header className="flex items-center justify-between px-6 py-4 bg-(--surface)/70 backdrop-blur-md border-b border-white/20 w-full shadow">
          {/* Logo */}
        <a href='#accueil'>
          <img src={`${BASE}static/icones/Logo.svg`} alt="Logo PW" className="h-10 w-auto" />
        </a>

        {/* Navigation (cachée sur mobile, visible à partir de md) */}
        <nav className="hidden lg:block">
          <ul className="flex gap-6 text-sm font-medium font-nav text-teal">
            <li className="hover:text-orange duration-300"><a href="#accueil">Accueil</a></li>
            <li className="hover:text-orange duration-300"><a href="#apropos">À propos</a></li>
            <li className="hover:text-orange duration-300"><a href="#competences">Compétences</a></li>
            <li className="hover:text-orange duration-300"><a href="#projets">Projets</a></li>
            <li className="hover:text-orange duration-300"><a href="#contacts">Contacts</a></li>
          </ul>
        </nav>

        <ThemeToggle/>

        {/* Bouton burger (visible uniquement sur mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-orange"
          aria-label="Menu"
        >
          {isOpen ? <HiXMark size={30} /> : <HiBars2 size={30} />}
        </button>
      </header>

      {isOpen && (
        <motion.nav
          className="absolute top-full left-0 w-full bg-(--surface)/70 backdrop-blur-md border-b border-white/20 shadow lg:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.ul className="flex flex-col gap-4 p-6 text-2xl text-left font-medium font-nav text-teal"
            initial={{opacity:0, y:20}}
            whileInView={{opacity:1, y:0}}
            viewport={{ once: true }}
            transition={{duration: 0.5, delay: 0.4}} 
          >
            <li className="hover:text-orange duration-300"><a href="#accueil" onClick={() => setIsOpen(false)}>Accueil</a></li>
            <hr />
            <li className="hover:text-orange duration-300"><a href="#apropos" onClick={() => setIsOpen(false)}>À propos</a></li>
            <hr />
            <li className="hover:text-orange duration-300"><a href="#competences" onClick={() => setIsOpen(false)}>Compétences</a></li>
            <hr />
            <li className="hover:text-orange duration-300"><a href="#projets" onClick={() => setIsOpen(false)}>Projets</a></li>
            <hr />
            <li className="hover:text-orange duration-300"><a href="#contacts" onClick={() => setIsOpen(false)}>Contacts</a></li>
            <hr />
            <li
              className='flex flex-col gap-5 mt-4'
            
            >
              {/* Bouton Télécharger mon CV */}
              <a href={`${BASE}CV_MAKANAGA_ETCHOU_WEN_JOANEL.pdf`}
                download
                className="flex items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-white bg-accent shadow  hover:bg-teal duration-300"
              >
                Télécharger mon CV
                <FiDownload size={20} aria-hidden="true" />
              </a> 


              {/* Bouton Envoyer un message (mail) */}
              <a href='https://mail.google.com/mail/?view=cm&to=wenetchou330@gmail.com' 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-accent border-2 border-accent shadow  hover:bg-teal duration-300"
              >
                Envoyer un message
                <FiArrowUpRight size={20} aria-hidden="true" />
              </a>  

              
              {/* Bouton Consulter mon Github */}
              <a href='https://github.com/Wen360-lab'
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-5 py-3 text-sm font-semibold text-accent underline hover:bg-teal duration-300"
              >
                Consulter mon Github
                <FiArrowUpRight  size={20} aria-hidden="true" />
              </a>
            </li>
          </motion.ul>
        
        </motion.nav>
      )}
    </div>
  )
}