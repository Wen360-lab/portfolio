import {motion} from 'motion/react'
import Button from './Button'
import Buttonspecial from './Buttonspecial'
const BASE = import.meta.env.BASE_URL

export default function CTA() {
    return (
        <section className='timbre -mt-5 w-full overflow-x-clip flex flex-col md:flex-row gap-10 justify-center items-center bg-(--navy) px-5 py-10'>
             {/* La section de droite : Photode profil */}
            <motion.div 
                className="bg-accent md:w-auto rounded-2xl"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
            >
                <img src={`${BASE}Images/wen.png`} alt="photo de Profil de wen joanel" className="w-auto" />
            </motion.div>

            <div className='flex flex-col gap-4 items-center'>
                <div className='flex flex-col pb-4 md:pb-8'>
                    <h1 className='text-white'>Télécharger mon CV <br />ou laisser moi un mail</h1>
                    <p className='font-nav text-xl text-white/90 text-center'>Prêt à discutez ensemble de votre projet ?<br />Envoyez moi un mail.</p>
                </div>

                {/* Les boutons : Télécharger mon CV et Envoyer un mail*/}
                <div className='flex flex-col sm:flex-row gap-2 md:gap-4 items-center justify-center'>
                    <Buttonspecial href='https://mail.google.com/mail/?view=cm&to=wenetchou330@gmail.com' external>Envoyer un message</Buttonspecial>
                    <Button href={`${BASE}CV_MAKANAGA_ETCHOU_WEN_JOANEL.pdf`} download>Télécharger mon cv</Button>
                </div>
            </div>
        </section>
    )
}