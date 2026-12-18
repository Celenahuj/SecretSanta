import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'

type Props = {
  ouverte: boolean
  titre: string
  onFermer: () => void
  children: ReactNode
}

/** Fenêtre modale animée (fond + carte qui « pop »). Se ferme avec Échap ou un clic à l'extérieur. */
export function Modale({ ouverte, titre, onFermer, children }: Props) {
  useEffect(() => {
    if (!ouverte) return
    const fermerAvecEchap = (event: KeyboardEvent) => event.key === 'Escape' && onFermer()
    window.addEventListener('keydown', fermerAvecEchap)
    return () => window.removeEventListener('keydown', fermerAvecEchap)
  }, [ouverte, onFermer])

  return (
    <AnimatePresence>
      {ouverte && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onFermer}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={titre}
            className="max-h-[85svh] w-full max-w-md overflow-y-auto rounded-xl bg-background p-6 text-secondary shadow-2xl"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="mb-4 font-serif text-2xl font-bold">{titre}</h2>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
