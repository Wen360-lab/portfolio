import { motion } from 'motion/react'
import Button from './Button'
import Buttonspecial from './Buttonspecial'
// import Stats from './Stats'

const BASE = import.meta.env.BASE_URL

export default function About() {
    return (
        <section id="apropos" className="timbre -mt-5 relative z-10 flex flex-col-reverse md:flex-row items-center justify-center md:gap-35 bg-(--surface) px-6 py-20 w-full">
            {/* La section de gauche : Titre + Description + CTA */}
            <div className="flex flex-col w-full items-start md:w-1/2 h-auto">

            {/* A propos de moi : le titre */}
                <motion.p 
                    className="text-teal text-4xl text-center pt-10 md:pt-2 pb-12 md:text-left"
                    initial={{opacity:0, y:20}}
                    whileInView={{opacity:1, y:0}}
                    viewport={{ once: true }}
                    transition={{duration: 0.5, delay: 0.4}}
                >
                    Salut, je me présente
                </motion.p>

                {/* Mon nom complet */}
                <motion.p 
                    className="text-teal text-3xl text-left mb-10 "
                    initial={{opacity:0, y:20}}
                    whileInView={{opacity:1, y:0}}
                    viewport={{ once: true }}
                    transition={{duration: 0.7, delay: 0.5}}
                >
                    Je suis <span className='text-accent text-4xl font-extrabold'>MAKANAGA ETCHOU <br />WEN JOANEL <br /></span>
                    <span className='font-medium text-2xl text-accent'>Développeur web Front-end Junior</span>
                </motion.p>

                {/* La description */}
                <motion.p 
                    className='pt-2 pb-2 text-gray text-left font-nav flex md:pt-8 md:pb-8'
                    initial={{opacity:0, y:20}}
                    whileInView={{opacity:1, y:0}}
                    viewport={{ once: true }}
                    transition={{duration: 0.7, delay: 0.6}} 
                >
                   Passionné par la création d'interfaces claires, 
                   intuitives et performantes, j'aime relever de nouveaux défis, 
                   explorer de nouvelles technologies et transformer des idées en expériences web utiles.
                    Pour moi, un bon produit ne se limite pas à fonctionner : il doit être agréable à utiliser et conçu avec intention.

                </motion.p>

                {/* Le bouton Télécharger mon CV et consulter mon Github */}
                <motion.div className='flex flex-col sm:flex-row gap-2 md:gap-4'
                    initial={{opacity:0, y:20}}
                    whileInView={{opacity:1, y:0}}
                    viewport={{ once: true }}
                    transition={{duration: 0.8, delay: 0.7}} 
                >
                    <Button href={`${BASE}CV_MAKANAGA_ETCHOU_WEN_JOANEL.pdf`} download>Télécharger mon cv</Button>
                    <Buttonspecial href='https://github.com/Wen360-lab' external>Consulter mon Github</Buttonspecial>
                </motion.div>

                {/* La ligne qui les séparent (Bouton et Stats) */}
                {/* <hr className='border-gray/50 mt-10 w-full'/> */}

                {/* Le composant des statistiques */}
                {/* <Stats/> */}

            </div>
            {/* La section de droite : Photo de profil */}
            <motion.div 
                className="bg-accent md:w-auto rounded-2xl"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
            >
                <img src={`${BASE}Images/wen.png`} alt="Profil tof" className="h-auto w-auto" />
            </motion.div>
        </section>  
    )
};

