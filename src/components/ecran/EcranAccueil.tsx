import { motion } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { DecorationsAccueil } from '@/components/layout/DecorationsAccueil'
import { FondNoel } from '@/components/layout/FondNoel'

type Props = {
  onCommencer: () => void
}

/** Écran 1 : composition festive « ho ho ho » + bouton d'accès à la saisie des participants. */
export function EcranAccueil({ onCommencer }: Props) {
  return (
    <main className="relative flex min-h-svh flex-col items-center overflow-hidden bg-primary">
      <FondNoel />

      <div className="relative flex min-h-svh w-full max-w-md flex-col px-[25px] pb-9 pt-4">
        <h1 className="sr-only">Secret Santa — le tirage au sort du Père Noël secret</h1>

        <div className="flex flex-1 items-center justify-center">
          <DecorationsAccueil />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="mb-3 text-center text-sm font-semibold text-carte/80"
        >
          Tirez au sort, passez le téléphone, gardez le secret 🤫
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 1.75 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full"
        >
          <Button onClick={onCommencer}>Commencer le tirage</Button>
        </motion.div>
      </div>
    </main>
  )
}
