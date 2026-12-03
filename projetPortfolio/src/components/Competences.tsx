import { motion } from 'motion/react'

export default function Competences() {
  return (
    <section id="competences" className="bg-blue-light px-6 py-16 text-center">
        {/* Le titre de la section Compétences */}
        <motion.h1
            className="text-white font-heading pb-4"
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
                    Dessin de maquettes sur Figma : tableaux de bord, formulaires, pages
                    d'inscription. Je cherche des interfaces claires et faciles à utiliser.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Identité visuelle</p>
                <p className="text-white/80 mb-4">
                    Création de logos et de variantes de couleurs, avec Figma et Inkscape.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Couleurs et typographie</p>
                <p className="text-white/80">
                    Je compose des palettes cohérentes et j'associe les polices avec soin
                    pour garder une lecture confortable.
                </p>
            </motion.div>

            {/* Colonne 2 : Développement web */}
            <motion.div
                className="flex-1 text-left"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35 }}
            >
                <h2 className="text-teal mb-4">Développement web</h2>

                <p className="font-nav font-semibold text-teal">Développement front-end</p>
                <p className="text-white/80 mb-4">
                    Je construis la partie visible des sites avec HTML, CSS, JavaScript,
                    React, Next.js et Tailwind CSS, en restant fidèle à la maquette.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Animations</p>
                <p className="text-white/80 mb-4">
                    Petites animations avec Motion, pour rendre une page vivante
                    sans la surcharger.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Outils de travail</p>
                <p className="text-white/80">
                    Git et GitHub pour sauvegarder et partager mon code, Vercel pour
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

                <p className="font-nav font-semibold text-teal">Curiosité et apprentissage autonome</p>
                <p className="text-white/80 mb-4">
                    J'apprends beaucoup par moi-même : vidéos, essais et pratique,
                    notamment en design.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Créativité</p>
                <p className="text-white/80 mb-4">
                    J'aime imaginer des identités et des interfaces qui ont du caractère,
                    et m'entraîner avec des défis comme le Daily UI Challenge.
                </p>
                <br />

                <p className="font-nav font-semibold text-teal">Persévérance</p>
                <p className="text-white/80">
                    Face à un blocage, je cherche, j'essaie et je ne lâche pas avant
                    d'avoir trouvé une solution.
                </p>
            </motion.div>
        </div>
    </section>
  )
}