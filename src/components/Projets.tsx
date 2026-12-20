import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FiArrowUpRight, FiX } from 'react-icons/fi'

const BASE = import.meta.env.BASE_URL

type Projet = {
  titre: string
  image: string
  resume: string
  outils: string[]
  link: string
  details?: Partial<Record<'contexte' | 'cible' | 'role' | 'choix' | 'retenu', string>>
}

const projects: Projet[] = [
  {
    titre: 'Présence',
    image: `${BASE}Images/presence.png`,
    resume: "Application web de gestion de l'assiduité scolaire, pour mieux suivre les présences en classe (première version).",
    outils: ['React', 'Next.js', 'Tailwind CSS', 'Motion', 'LocalStorage', 'TypeScript', 'HTML', 'CSS'],
    link: 'https://presence-coral.vercel.app/',
    details: {
      contexte: "Au Gabon, et plus précisément à Libreville, la gestion de l'assiduité en classe repose encore trop souvent sur des registres en papier, qui présentent de nombreux inconvénients. Les effectifs, de plus en plus nombreux, rendent en plus le suivi de chaque apprenant difficile. Présence est née dans ce contexte, pour aider les enseignants à suivre plus efficacement la présence de chaque apprenant.",
      cible: "Présence s'adresse directement aux enseignants, acteurs principaux du suivi de la classe.",
      role: 'Concepteur et développeur',
      choix: "Les données sont stockées directement dans le navigateur de l'utilisateur (LocalStorage), pour proposer une première version simple et utilisable : un MVP, c'est-à-dire un produit minimum viable.",
      retenu: "Ce projet m'a appris à gérer un projet, des données et mon temps, à concevoir le modèle de données (MCD/MLD), à réaliser un benchmark, à maquetter, et à utiliser des technologies modernes.",
    },
  },
  {
    titre: 'Portail Portfolio',
    image: `${BASE}Images/portailPortfolio.png`,
    resume: "Version d'équipe : plateforme web qui met en avant les développeurs de la promo 14 de l'École 241.",
    outils: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'HTML', 'CSS'],
    link: 'https://portail-portfolio-v3-deploy-1.vercel.app/',
    details: {
      contexte: "Projet collaboratif réalisé pendant la formation, pour promouvoir les développeurs de la promo 14 (Libreville) de l'École 241 (programme D'Click initié par l'OIF).",
      cible: "Cette plateforme est destinée aux recruteurs, aux agences digitales et aux professionnels du numérique.",
      role: "Conception des maquettes et design d'interface",
      choix: "Concevoir une interface à la fois simple et professionnelle, en adaptant les besoins au contexte du projet.",
      retenu: "Ce projet d'équipe m'a appris à m'adapter, à collaborer et à m'entraider, à garder un regard critique, à concilier exigences techniques et non techniques, et à gérer mon temps.",
    },
  },
  {
    titre: 'Portail Portfolio Pro',
    image: `${BASE}Images/portailPortfolioPro.png`,
    resume: 'Ma version personnelle du portail, reconstruite après la formation.',
    outils: ['React', 'Next.js', 'Tailwind CSS', 'Motion', 'TypeScript', 'HTML', 'CSS'],
    link: 'https://portail-portfolio-pro.vercel.app/',
    details: {
      contexte: "Remaster personnel du portail des développeurs de la promotion 14, initialement conçu en équipe pendant la formation.",
      cible: "Avant tout un projet d'apprentissage, pour me faire progresser en développement front-end et en conception d'interface utilisateur.",
      role: 'Concepteur et développeur',
      choix: "Garder l'identité du portail d'origine tout en approfondissant l'architecture du code et le système de design.",
      retenu: "Ce projet m'a appris à aller au bout de ma vision. Il m'a aussi permis de consolider mes connaissances : design system, déploiement d'un site web et gestion des erreurs.",
    },
  },
]

const rubriques = [
  ['Contexte', 'contexte'],
  ['Pour qui', 'cible'],
  ['Mon rôle', 'role'],
  ['Mes choix', 'choix'],
  ["Ce que j'en ai retenu", 'retenu'],
] as const

export default function Projets() {
  const [ouvert, setOuvert] = useState<Projet | null>(null)

  useEffect(() => {
    const fermer = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOuvert(null)
    }
    window.addEventListener('keydown', fermer)
    return () => window.removeEventListener('keydown', fermer)
  }, [])

  return (
    <>
      <section id="projets" className="timbre bg-(--surface)/80 px-6 py-16 text-center">

        <motion.h1
          className="text-teal pb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Mes projets récents
        </motion.h1>

        <div className="flex flex-col gap-10 max-w-5xl mx-auto">
          {projects.map((project, index) => {
            const aDesDetails = Object.values(project.details ?? {}).some(Boolean)

            return (
              <motion.div
                key={project.titre}
                className="flex flex-col md:flex-row gap-5 items-center p-3 text-left bg-blue-light rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img
                  src={project.image}
                  alt={project.titre}
                  className="w-full md:w-3/5 h-auto object-cover p-3 rounded-3xl"
                />
                <div className="p-6 md:w-2/5">
                  <h2 className="police-2 pb-4 md:pb-10">{project.titre}</h2>
                  <p className="text-(--dark) pb-2 md:pb-3">{project.resume}</p>

                  {project.outils.length > 0 && (
                    <ul className="flex flex-wrap gap-2 mt-4 mb-10">
                      {project.outils.map((outil) => (
                        <li key={outil} className="rounded-full bg-white/60 px-3 py-1 text-xs font-medium text-(--dark)">
                          {outil}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    {aDesDetails && (
                      <button
                        onClick={() => setOuvert(project)}
                        className="rounded-full px-5 py-2 text-sm font-semibold border-2 border-teal text-teal hover:bg-teal hover:text-white duration-500 cursor-pointer shadow"
                      >
                        En savoir plus
                      </button>
                    )}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold shadow border-2 border-yellow text-white bg-accent hover:bg-yellow hover:border-orange duration-500"
                    >
                      Consulter
                      <FiArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* La fenêtre de détails, placée après la section */}
      <AnimatePresence>
        {ouvert && (
          <motion.div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOuvert(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titre-projet"
              data-lenis-prevent
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-(--surface) p-8 text-left"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOuvert(null)}
                aria-label="Fermer"
                className="absolute top-4 right-4 text-teal"
              >
                <FiX size={24} />
              </button>

              <h3 id="titre-projet" className="text-2xl font-semibold text-teal">{ouvert.titre}</h3>
              <p className="mt-2 text-gray">{ouvert.resume}</p>

              {rubriques.map(([label, cle]) =>
                ouvert.details?.[cle] ? (
                  <div key={cle} className="mt-6">
                    <h4 className="font-semibold text-orange">{label}</h4>
                    <p className="mt-1 text-gray">{ouvert.details[cle]}</p>
                  </div>
                ) : null
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}