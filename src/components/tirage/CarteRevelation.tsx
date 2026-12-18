import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { Etiquette } from '@/components/ui/Etiquette'

type Props = {
  participant: string
  destinataire: string
  /** Appelé une fois la carte refermée : le tour du participant est terminé. */
  onTermine: () => void
  /** Le participant s'est trompé de nom : retour à la liste sans rien révéler. */
  onAnnuler: () => void
}

type Etat = 'cachee' | 'revelee' | 'fermeture'

const FACE = 'absolute inset-0 flex flex-col items-center justify-between gap-6 rounded-2xl bg-carte px-6 py-7 text-primary shadow-2xl [backface-visibility:hidden]'

/**
 * Carte qui se retourne en 3D (rotateY piloté par Motion) pour révéler le destinataire.
 * Le nom du destinataire n'est inséré dans le DOM qu'au moment de la révélation (anti-spoiler).
 */
export function CarteRevelation({ participant, destinataire, onTermine, onAnnuler }: Props) {
  const [etat, setEtat] = useState<Etat>('cachee')
  const reduireAnimations = useReducedMotion()
  const retournee = etat === 'revelee'

  return (
    <div className="w-full [perspective:1200px]">
      <motion.div
        className="relative h-[26rem] w-full [transform-style:preserve-3d]"
        initial={{ opacity: 0, y: 40, rotateZ: -3 }}
        animate={{ opacity: 1, y: 0, rotateZ: 0, rotateY: retournee ? 180 : 0 }}
        transition={{
          rotateY: { duration: reduireAnimations ? 0 : 0.8, ease: [0.65, 0, 0.35, 1] },
          default: { type: 'spring', stiffness: 260, damping: 22 },
        }}
        onAnimationComplete={() => {
          // La carte vient de se refermer : on passe au participant suivant
          if (etat === 'fermeture') onTermine()
        }}
      >
        {/* Recto : à qui passer le téléphone */}
        <section className={FACE} aria-hidden={retournee}>
          <Etiquette>Passe le téléphone à</Etiquette>

          <div className="text-center">
            <p className="break-words font-serif text-[50px] font-semibold leading-tight">{participant}</p>
            <p className="mt-4 text-sm opacity-70">Vérifie que personne ne regarde par-dessus ton épaule 👀</p>
          </div>

          <div className="flex w-full flex-col gap-2">
            <motion.div whileTap={{ scale: 0.96 }}>
              <Button variant="rouge" onClick={() => setEtat('revelee')} disabled={etat !== 'cachee'}>
                Toucher pour découvrir
              </Button>
            </motion.div>
            <button
              type="button"
              onClick={onAnnuler}
              disabled={etat !== 'cachee'}
              className="py-2 text-sm underline underline-offset-4 opacity-70"
            >
              Ce n’est pas moi
            </button>
          </div>
        </section>

        {/* Verso : le résultat */}
        <section className={`${FACE} [transform:rotateY(180deg)]`} aria-hidden={!retournee} aria-live="polite">
          <Etiquette>Tu offres un cadeau à</Etiquette>

          {etat !== 'cachee' && (
            <div className="relative text-center">
              <motion.p
                className="break-words font-serif text-[50px] font-semibold leading-tight text-rouge-bouton"
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 300, damping: 14 }}
              >
                {destinataire}
              </motion.p>
              <Confettis />
            </div>
          )}

          <motion.div className="w-full" whileTap={{ scale: 0.96 }}>
            <Button onClick={() => setEtat('fermeture')} disabled={etat !== 'revelee'} variant="vert">
              J’ai retenu, cacher
            </Button>
          </motion.div>
        </section>
      </motion.div>
    </div>
  )
}

/** Petite explosion d'emojis autour du nom révélé. */
function Confettis() {
  const emojis = ['🎁', '❄️', '⭐', '🎄', '✨', '🎅', '❄️', '🎁']

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {emojis.map((emoji, index) => {
        const angle = (index / emojis.length) * Math.PI * 2
        return (
          <motion.span
            key={index}
            className="absolute left-1/2 top-1/2 text-2xl"
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{
              x: Math.cos(angle) * 120,
              y: Math.sin(angle) * 80,
              opacity: [0, 1, 0],
              scale: [0, 1.2, 0.8],
              rotate: 180,
            }}
            transition={{ delay: 0.7, duration: 1.2, ease: 'easeOut' }}
          >
            {emoji}
          </motion.span>
        )
      })}
    </div>
  )
}
