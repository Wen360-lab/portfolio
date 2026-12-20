import { motion } from 'motion/react'

export default function Competences() {
  return (
    <section id="competences" className="bg-blue-light px-6 py-16 text-center">
        {/* Le titre de la section Compétences */}
        <motion.h1
            className="text-teal-dark font-heading pb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            Mes compétences
        </motion.h1>

        <div className="flex flex-col md:flex-row gap-10 justify-center">

            {/* Bloc 1 */}

            <div className="relative px-10 py-12">
            {/* Lignes horizontales : haut et bas */}
            <span aria-hidden="true" className="pointer-events-none absolute top-0 -left-5 -right-5 h-0.5 bg-white/80" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-5 -right-5 h-0.5 bg-white/80" />

            {/* Lignes verticales : gauche et droite */}
            <span aria-hidden="true" className="pointer-events-none absolute left-0 -top-5 -bottom-5 w-0.5 bg-white/80" />
            <span aria-hidden="true" className="pointer-events-none absolute right-0 -top-5 -bottom-5 w-0.5 bg-white/80" />
                {/* Colonne 1 : Design */}
                <motion.div
                    className="flex-1 text-left"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h2 className="text-teal-dark mb-4">Design</h2>

                    <p className="font-nav font-semibold text-teal ">Design d'interface (UI)</p>
                    <p className="text-king/95 mb-4">
                        Je conçois des maquettes sur Figma : tableaux de bord, formulaires, pages d'inscription. 
                        Je cherche des interfaces claires et cohérentes, et je me forme en parallèle à l'UX.
                    </p>
                    <br />

                    <p className="font-nav font-semibold text-teal">Identité visuelle</p>
                    <p className="text-king/95 mb-4">
                        Création de logos et de variantes de couleurs, avec Figma.
                    </p>
                    <br />

                    <p className="font-nav font-semibold text-teal">Couleurs et typographie</p>
                    <p className="text-king/95 mb-4">
                        Je compose des palettes cohérentes, avec une couleur d'accent et deux neutres, et j'associe deux polices pour une lecture confortable.
                    </p>
                </motion.div>
            </div>


            {/* Bloc 2  */}
            
            <div className="relative px-10 py-12">
            {/* Lignes horizontales : haut et bas */}
            <span aria-hidden="true" className="pointer-events-none absolute top-0 -left-5 -right-5 h-0.5 bg-white/80" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-5 -right-5 h-0.5 bg-white/80" />

            {/* Lignes verticales : gauche et droite */}
            <span aria-hidden="true" className="pointer-events-none absolute left-0 -top-5 -bottom-5 w-0.5 bg-white/80" />
            <span aria-hidden="true" className="pointer-events-none absolute right-0 -top-5 -bottom-5 w-0.5 bg-white/80" />
                {/* Colonne 2 : Développement web */}
                <motion.div
                    className="flex-1 text-left"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                >
                    <h2 className="text-teal-dark mb-4">Développement web</h2>

                    <p className="font-nav font-semibold text-teal">Développement front-end</p>
                    <p className="text-king/95 mb-4">
                        Je construis la partie visible des sites avec React, Next.js, TypeScript et Tailwind CSS, en restant fidèle à la maquette et en l'adaptant aux écrans de téléphone.
                    </p>
                    <br />

                    <p className="font-nav font-semibold text-teal">Animations</p>
                    <p className="text-king/95 mb-4">
                        Petites animations avec Motion, pour rendre une page vivante
                        sans la surcharger.
                    </p>
                    <br />

                    <p className="font-nav font-semibold text-teal">Outils de travail</p>
                    <p className="text-king/95">
                        Git et GitHub pour sauvegarder et partager mon code, Vercel pour
                        mettre mes projets en ligne, Jira pour suivre l'avancement.
                    </p>
                </motion.div>
            </div>


            {/* Bloc 3 */}

            <div className="relative px-10 py-12">
            {/* Lignes horizontales : haut et bas */}
            <span aria-hidden="true" className="pointer-events-none absolute top-0 -left-5 -right-5 h-0.5 bg-white/80" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-5 -right-5 h-0.5 bg-white/80" />

            {/* Lignes verticales : gauche et droite */}
            <span aria-hidden="true" className="pointer-events-none absolute left-0 -top-5 -bottom-5 w-0.5 bg-white/80" />
            <span aria-hidden="true" className="pointer-events-none absolute right-0 -top-5 -bottom-5 w-0.5 bg-white/80" />

                {/* Colonne 3 : Qualités personnelles */}
                <motion.div
                    className="flex-1 text-left"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <h2 className="text-teal-dark mb-4">Ma façon de travailler</h2>

                    <p className="font-nav font-semibold text-teal">Curiosité et apprentissage autonome</p>
                    <p className="text-king/95 mb-4">
                        J'apprends beaucoup par moi-même : vidéos, essais et pratique,
                        notamment en design.
                    </p>
                    <br />

                    <p className="font-nav font-semibold text-teal">Créativité</p>
                    <p className="text-king/95 mb-4">
                        J'aime donner du caractère à une identité ou à une interface, et je m'entraîne avec des défis pour progresser.
                    </p>
                    <br />

                    <p className="font-nav font-semibold text-teal">Persévérance</p>
                    <p className="text-king/95">
                        Quand je suis bloqué, je cherche et j'essaie d'abord seul, puis je demande conseil à mes collègues et à des professionnels, jusqu'à trouver une solution.
                    </p>
                </motion.div>
            </div>
        </div>
    </section>
  )
}