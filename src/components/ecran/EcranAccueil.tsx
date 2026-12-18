import { motion } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { DecorationsAccueil } from '@/components/layout/DecorationsAccueil'

type Props = {
  onCommencer: () => void
}

const ETAPES = [
  { emoji: '✍️', texte: 'Ajoutez le prénom de chaque participant' },
  { emoji: '🎲', texte: 'Lancez le tirage au sort' },
  { emoji: '📱', texte: 'Passez l’appareil : chacun découvre en secret à qui il offre' },
]

/**
 * Écran 1 : composition festive « ho ho ho » + bouton d'accès à la saisie des participants.
 * Mobile : la maquette Figma (composition au-dessus du bouton).
 * Ordinateur (lg) : deux colonnes, la composition à gauche et la présentation à droite.
 */
export function EcranAccueil({ onCommencer }: Props) {
  return (
    <main className="relative flex h-dvh flex-col items-center overflow-hidden">
      <div className="relative flex h-full w-full max-w-md flex-col gap-5 px-[25px] pb-6 pt-3 lg:max-w-6xl lg:flex-row lg:items-center lg:gap-20 lg:px-12 lg:py-12">
        {/* Composition : toute la largeur sur mobile, toute la hauteur sur ordinateur */}
        <div className="flex min-h-0 flex-1 items-center [container-type:size] lg:h-full lg:w-[min(45%,calc((100dvh-6rem)*0.5346))] lg:flex-none">
          <DecorationsAccueil />
        </div>

        <div className="flex flex-col lg:flex-1">
          <motion.h1
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="sr-only lg:not-sr-only lg:mb-4 lg:font-serif lg:text-7xl lg:font-bold lg:leading-none lg:text-carte xl:text-8xl"
          >
            Secret Santa
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            className="hidden lg:mb-8 lg:block lg:text-xl lg:font-semibold lg:text-carte/80"
          >
            Tirez au sort, passez le téléphone, gardez le secret 🤫
          </motion.p>

          {/* Étapes : seulement sur grand écran, où il y a la place de présenter le concept */}
          <motion.ol
            className="mb-10 hidden flex-col gap-4 lg:flex"
            initial="cache"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 1.7 } } }}
          >
            {ETAPES.map((etape, index) => (
              <motion.li
                key={etape.texte}
                variants={{ cache: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 } }}
                className="flex items-center gap-4 text-lg text-carte"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-carte/60 font-serif text-xl font-bold">
                  {index + 1}
                </span>
                <span>
                  {etape.texte} <span aria-hidden="true">{etape.emoji}</span>
                </span>
              </motion.li>
            ))}
          </motion.ol>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 1.75 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full lg:max-w-sm"
          >
            <Button onClick={onCommencer}>Commencer le tirage</Button>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
