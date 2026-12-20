import { motion } from 'motion/react'

const PAS = 0.03     // secondes entre deux lettres
const DEPART = 0.3   // attente avant le début de l'écriture

type Segment = { texte: string; surligne?: boolean; saut?: boolean }

const segments: Segment[] = [
  { texte: 'Passionné de' },
  { texte: 'design', surligne: true },
  { texte: 'et de' },
  { texte: 'code,', surligne: true },
  { texte: 'je crée des', saut: true },
  { texte: 'interfaces pensées', surligne: true },
  { texte: "avant d'être" },
  { texte: 'codées.', surligne: true },
]

// Pour chaque segment : combien de lettres ont déjà été écrites avant lui
let total = 0
const debuts = segments.map((s) => {
  const d = total
  total += s.texte.replace(/ /g, '').length
  return d
})

const phrase = segments.map((s) => s.texte).join(' ')

function Lettres({ texte, debut }: { texte: string; debut: number }) {
  let n = debut
  return (
    <>
      {texte.split(' ').map((mot, i, mots) => (
        <span key={i}>
          <span className="inline-block whitespace-nowrap">
            {mot.split('').map((l, j) => (
              <motion.span
                key={j}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.05, delay: DEPART + n++ * PAS }}
              >
                {l}
              </motion.span>
            ))}
          </span>
          {i < mots.length - 1 && ' '}
        </span>
      ))}
    </>
  )
}

export default function Hero() {
  return (
    <section className="sticky top-0 overflow-hidden px-6 py-6 md:py-30 text-center bg-cover bg-center bg-accent">
      <div className="flex flex-col items-center">
        <h1 className="text-black police text-left" aria-label={phrase}>
          <span aria-hidden="true">
            {segments.map((seg, i) => {
              const nb = seg.texte.replace(/ /g, '').length
              const lettres = <Lettres texte={seg.texte} debut={debuts[i]} />
              return (
                <span key={i}>
                  {seg.saut && <br className="hidden md:block" />}
                  {seg.surligne ? (
                    <motion.span
                      className="px-2 rounded-lg box-decoration-clone text-black bg-linear-to-r from-yellow to-yellow bg-no-repeat"
                      initial={{ backgroundSize: '0% 100%' }}
                      animate={{ backgroundSize: '100% 100%' }}
                      transition={{ duration: nb * PAS, delay: DEPART + debuts[i] * PAS, ease: 'linear' }}
                    >
                      {lettres}
                    </motion.span>
                  ) : (
                    lettres
                  )}
                  {i < segments.length - 1 && ' '}
                </span>
              )
            })}
          </span>
        </h1>
      </div>
    </section>
  )
}