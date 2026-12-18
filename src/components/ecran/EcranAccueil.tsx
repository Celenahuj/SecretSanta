import { motion } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { DecorationsAccueil } from '@/components/layout/DecorationsAccueil'
import { FondNoel } from '@/components/layout/FondNoel'

type Props = {
  onCommencer: () => void
}

/** Écran 1 : présentation festive + bouton d'accès à la saisie des participants. */
export function EcranAccueil({ onCommencer }: Props) {
  return (
    <main className="relative flex min-h-svh flex-col items-center overflow-hidden bg-primary">
      <FondNoel />

      <div className="relative flex min-h-svh w-full max-w-6xl flex-col px-5 pb-8 md:px-12">
        <h1 className="sr-only">Secret Santa — le tirage au sort du Père Noël secret</h1>

        <div className="flex flex-1 items-center justify-center">
          <DecorationsAccueil />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mx-auto mb-4 max-w-md text-center text-sm text-background/80"
        >
          Ajoutez vos amis, lancez le tirage, puis passez le téléphone :
          chacun découvre en secret à qui il offre un cadeau.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="mx-auto w-full max-w-md"
        >
          <Button onClick={onCommencer}>Commencer le tirage</Button>
        </motion.div>
      </div>
    </main>
  )
}
