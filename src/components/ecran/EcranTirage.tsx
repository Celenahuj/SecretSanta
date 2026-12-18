import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Eye } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { BoutonRetour } from '@/components/ui/BoutonRetour'
import { Modale } from '@/components/ui/Modale'
import { Etiquette } from '@/components/ui/Etiquette'
import { CarteRevelation } from '@/components/tirage/CarteRevelation'
import { asset } from '@/lib/asset'
import type { Resultats } from '@/lib/tirage'

type Props = {
  participants: string[]
  resultats: Resultats
  dejaVus: string[]
  onVu: (participant: string) => void
  onRetour: () => void
  onRecommencer: () => void
}

type Fenetre = 'aucune' | 'avertissement' | 'recap' | 'quitter'

/** Boules de Noël suspendues, qui se balancent. */
function DecorationsTirage() {
  return (
    <div className="pointer-events-none relative h-[clamp(7rem,calc(100dvh-31rem),25.5rem)] w-full shrink-0 lg:absolute lg:inset-x-0 lg:top-0 lg:h-[60dvh]" aria-hidden="true">
      <motion.img
        src={asset('images/boulerouge.svg')}
        alt=""
        className="absolute left-12 top-0 h-[64%] w-auto origin-top lg:left-[12%]"
        animate={{ rotate: [-6, 6, -6] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src={asset('images/boulevert.svg')}
        alt=""
        className="absolute right-8 top-0 h-[82%] w-auto origin-top lg:right-[12%]"
        animate={{ rotate: [5, -5, 5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/**
 * Écran 3 : parcours de révélation anti-spoiler (Pass & Play).
 * Chaque participant touche son prénom, découvre son destinataire sur une carte
 * qui se retourne, puis la referme avant de passer l'appareil.
 */
export function EcranTirage({ participants, resultats, dejaVus, onVu, onRetour, onRecommencer }: Props) {
  const [selection, setSelection] = useState<string | null>(null)
  const [fenetre, setFenetre] = useState<Fenetre>('aucune')

  const toutLeMondeAVu = dejaVus.length === participants.length
  const fermer = () => setFenetre('aucune')

  return (
    <main className="relative isolate flex h-dvh w-full justify-center overflow-hidden">
      <BoutonRetour onClick={() => setFenetre('quitter')} />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col px-5 pb-6 min-[400px]:px-[34px] lg:static lg:justify-center lg:py-12">
        <DecorationsTirage />

        <AnimatePresence mode="wait">
          {selection ? (
            /* --- Étape 2 : révélation pour le participant choisi --- */
            <motion.div key={`carte-${selection}`} className="relative" exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25 }}>
              <CarteRevelation
                participant={selection}
                destinataire={resultats[selection]}
                onAnnuler={() => setSelection(null)}
                onTermine={() => {
                  onVu(selection)
                  setSelection(null)
                }}
              />
            </motion.div>
          ) : (
            /* --- Étape 1 : chacun choisit son prénom --- */
            <motion.section
              key="liste"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="relative flex min-h-0 flex-col items-center gap-5 rounded-2xl bg-carte px-6 py-7 text-primary shadow-2xl"
              aria-label="Choix du participant"
            >
              <Etiquette>
                {toutLeMondeAVu ? 'Tirage terminé' : 'Qui tient le téléphone ?'}
              </Etiquette>

              {toutLeMondeAVu ? (
                <div className="shrink-0 text-center">
                  <motion.p
                    className="text-6xl"
                    animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
                  >
                    🎄
                  </motion.p>
                  <p className="mt-3 font-serif text-2xl font-bold">Tout le monde a découvert son destinataire !</p>
                  <p className="mt-2 text-sm opacity-70">Joyeuses fêtes et bons cadeaux 🎁</p>
                </div>
              ) : (
                <p className="shrink-0 text-center text-sm opacity-80">
                  Touche ton prénom pour découvrir à qui tu offres un cadeau.
                </p>
              )}

              {/* Grille des prénoms, apparition en cascade */}
              <motion.ul
                className="-mx-1 grid min-h-0 w-[calc(100%+0.5rem)] grid-cols-2 gap-3 overflow-y-auto px-1 py-1"
                initial="cache"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
              >
                {participants.map((participant) => {
                  const vu = dejaVus.includes(participant)
                  return (
                    <motion.li
                      key={participant}
                      variants={{ cache: { opacity: 0, y: 12, scale: 0.9 }, visible: { opacity: 1, y: 0, scale: 1 } }}
                    >
                      <motion.button
                        type="button"
                        disabled={vu}
                        onClick={() => setSelection(participant)}
                        whileHover={vu ? undefined : { scale: 1.04 }}
                        whileTap={vu ? undefined : { scale: 0.94 }}
                        aria-label={vu ? `${participant} a déjà découvert son destinataire` : `Je suis ${participant}`}
                        className={`flex w-full items-center justify-center gap-2 rounded-lg border-2 px-3 py-3 font-serif text-xl font-semibold ${
                          vu
                            ? 'cursor-not-allowed border-primary/20 text-primary/40 line-through'
                            : 'border-primary bg-primary text-carte'
                        }`}
                      >
                        {vu && <Check size={18} className="shrink-0" />}
                        <span className="truncate">{participant}</span>
                      </motion.button>
                    </motion.li>
                  )
                })}
              </motion.ul>

              <p className="shrink-0 text-xs font-bold uppercase opacity-60" aria-live="polite">
                {dejaVus.length} / {participants.length} ont découvert
              </p>

              {toutLeMondeAVu && (
                <Button variant="rouge" onClick={onRecommencer} className="shrink-0">
                  Nouveau Secret Santa
                </Button>
              )}
            </motion.section>
          )}
        </AnimatePresence>

        {/* Vue organisateur, protégée par une confirmation */}
        {!selection && (
          <button
            type="button"
            onClick={() => setFenetre('avertissement')}
            className="relative mx-auto mt-4 flex shrink-0 items-center gap-2 text-sm text-background/80 underline underline-offset-4"
          >
            <Eye size={16} /> Voir le récapitulatif complet
          </button>
        )}
      </div>

      <Modale ouverte={fenetre === 'avertissement'} titre="Êtes-vous sûr ?" onFermer={fermer}>
        <p className="mb-6">
          ⚠️ Attention aux spoilers ! Toutes les combinaisons vont s’afficher.
          À réserver à l’organisateur, en cas d’oubli.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row-reverse">
          <Button variant="rouge" onClick={() => setFenetre('recap')}>Oui, afficher</Button>
          <Button variant="vert" onClick={fermer}>Annuler</Button>
        </div>
      </Modale>

      <Modale ouverte={fenetre === 'recap'} titre="Récapitulatif" onFermer={fermer}>
        <motion.ul
          className="mb-6 flex flex-col gap-2"
          initial="cache"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
        >
          {participants.map((participant) => (
            <motion.li
              key={participant}
              variants={{ cache: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }}
              className="flex items-center justify-between gap-3 rounded-lg bg-primary/10 px-4 py-2"
            >
              <span className="truncate font-bold">{participant}</span>
              <span aria-label="offre à">🎁 →</span>
              <span className="truncate font-bold text-accent">{resultats[participant]}</span>
            </motion.li>
          ))}
        </motion.ul>
        <Button variant="vert" onClick={fermer}>Masquer</Button>
      </Modale>

      <Modale ouverte={fenetre === 'quitter'} titre="Annuler le tirage ?" onFermer={fermer}>
        <p className="mb-6">
          Le tirage actuel sera perdu. Vous reviendrez à la liste des participants pour en relancer un.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row-reverse">
          <Button variant="rouge" onClick={onRetour}>Oui, annuler</Button>
          <Button variant="vert" onClick={fermer}>Continuer le tirage</Button>
        </div>
      </Modale>
    </main>
  )
}
