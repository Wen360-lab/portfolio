import { motion } from 'motion/react'

export default function Competences() {
  return (
    <section id="competences" className="bg-blue-light px-6 py-16 text-center">
        {/* Le titre de la section Compétences */}
        <motion.h1
            className="text-white font-heading pb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            Découvrez mes compétences
        </motion.h1>

        <div className="flex flex-col md:flex-row gap-10 justify-center">
            {/* Colonne 1 : Design */}
            <motion.div
                className="flex-1 text-left"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <h2 className="text-teal mb-4">Design</h2>

                <p className="font-nav font-semibold text-teal">Design d'interface (UI/UX)</p>
                <p className="text-white/80 mb-4">
                    Conception de maquettes sur Figma : tableaux de bord, formulaires, pages
                    d'inscription. Je cherche des interfaces claires, agréables et faciles à utiliser.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Identité visuelle</p>
                <p className="text-white/80 mb-4">
                    Création de logos, de palettes de couleurs et de déclinaisons de marque,
                    avec Figma et Inkscape.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Couleurs et typographie</p>
                <p className="text-white/80">
                    Je construis des palettes cohérentes (une couleur d'accent, deux neutres)
                    et j'associe les polices avec soin pour garder une lecture confortable.
                </p>
            </motion.div>

            {/* Colonne 2 : Du design au web */}
            <motion.div
                className="flex-1 text-left"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35 }}
            >
                <h2 className="text-teal mb-4">Du design au web</h2>

                <p className="font-nav font-semibold text-teal">Intégration de maquettes</p>
                <p className="text-white/80 mb-4">
                    Je transforme mes maquettes en pages web fidèles au design, avec React,
                    Next.js et Tailwind CSS.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Animations</p>
                <p className="text-white/80 mb-4">
                    Ajout de petites animations avec Motion pour rendre une page vivante
                    sans la surcharger.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Outils de travail</p>
                <p className="text-white/80">
                    Git et GitHub pour sauvegarder et partager mon travail, Vercel pour
                    mettre mes projets en ligne, Jira pour suivre l'avancement.
                </p>
            </motion.div>

            {/* Colonne 3 : Qualités personnelles */}
            <motion.div
                className="flex-1 text-left"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <h2 className="text-teal mb-4">Qualités personnelles</h2>

                <p className="font-nav font-semibold text-teal">Créativité</p>
                <p className="text-white/80 mb-4">
                    J'aime imaginer des identités et des interfaces qui ont un caractère,
                    et m'entraîner avec des défis comme le Daily UI Challenge.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Persévérance et débrouillardise</p>
                <p className="text-white/80 mb-4">
                    Face à un blocage, je cherche, j'essaie et je ne lâche pas avant
                    d'avoir trouvé une solution.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Curiosité</p>
                <p className="text-white/80">
                    Un vrai goût pour apprendre de nouveaux outils et de nouvelles façons
                    de faire.
                </p>
            </motion.div>
        </div>
    </section>
  )
}