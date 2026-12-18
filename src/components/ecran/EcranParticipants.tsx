import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { BoutonRetour } from '@/components/ui/BoutonRetour'
import { MIN_PARTICIPANTS, LONGUEUR_MAX_PRENOM, nettoyerPrenom, validerPrenom } from '@/lib/participants'

type Props = {
  participants: string[]
  onParticipantsChange: (participants: string[]) => void
  onRetour: () => void
  onTirage: () => void
}

/** Écran 2 : saisie des participants avec validation (vide, doublon) et liste animée. */
export function EcranParticipants({ participants, onParticipantsChange, onRetour, onTirage }: Props) {
  const [nom, setNom] = useState('')
  const [erreur, setErreur] = useState('')
  const [champ, animerChamp] = useAnimate<HTMLFormElement>()

  const manquants = Math.max(0, MIN_PARTICIPANTS - participants.length)

  // Soumission du formulaire : déclenchée par le bouton « + » ou la touche Entrée
  function ajouterParticipant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nouveauNom = nettoyerPrenom(nom)
    const message = validerPrenom(nouveauNom, participants)

    if (message) {
      setErreur(message)
      // Petite secousse du champ pour signaler l'erreur
      animerChamp(champ.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.4 })
      return
    }

    onParticipantsChange([...participants, nouveauNom])
    setNom('')
    setErreur('')
  }

  function retirerParticipant(nomParticipant: string) {
    onParticipantsChange(participants.filter((p) => p !== nomParticipant))
    setErreur('')
  }

  return (
    <main className="relative flex h-dvh w-full flex-col items-center overflow-hidden">
      <BoutonRetour onClick={onRetour} />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col px-5 pb-8 pt-20 sm:px-8 sm:pt-24 lg:max-w-3xl lg:pb-12 lg:pt-28">
        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-6 font-serif text-[40px] font-bold leading-tight text-background lg:mb-10 lg:text-6xl"
        >
          Qui participe ?
        </motion.h1>

        {/* Champ + message d'erreur (affiché par-dessus la liste, sans la décaler) */}
        <div className="relative z-20 shrink-0">
          <form ref={champ} className="flex w-full items-center gap-3" onSubmit={ajouterParticipant} noValidate>
            <label className="sr-only" htmlFor="participant-name">
              Prénom du participant
            </label>

            <input
              id="participant-name"
              autoComplete="off"
              enterKeyHint="done"
              placeholder="Prénom…"
              maxLength={LONGUEUR_MAX_PRENOM + 5}
              value={nom}
              aria-invalid={erreur !== ''}
              aria-describedby="participant-erreur"
              onChange={(event) => {
                setNom(event.target.value)
                if (erreur) setErreur('')
              }}
              className={`h-[60px] min-w-0 flex-1 rounded-[15px] bg-carte px-5 text-lg text-primary outline-none placeholder:text-primary/40 focus:ring-2 ${
                erreur ? 'ring-2 ring-accent' : 'focus:ring-soft'
              }`}
            />

            <motion.button
              type="submit"
              aria-label="Ajouter un participant"
              whileTap={{ scale: 0.88 }}
              whileHover={{ scale: 1.05 }}
              className="flex h-[60px] w-[59px] shrink-0 items-center justify-center rounded-[10px] bg-sauge text-carte"
            >
              <Plus size={34} strokeWidth={2.5} />
            </motion.button>
          </form>

          <div id="participant-erreur" className="absolute left-0 top-full mt-2" aria-live="polite">
            <AnimatePresence>
              {erreur && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="inline-block whitespace-nowrap rounded-md bg-accent px-3 py-1 text-sm font-bold text-white shadow-lg"
                >
                  {erreur}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* État vide */}
        <AnimatePresence>
          {participants.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-7 rounded-2xl border border-dashed border-carte/60 px-4 py-6 text-center text-background/80"
            >
              Aucun participant pour l’instant.
              <br />
              Ajoutez au moins {MIN_PARTICIPANTS} prénoms 🎁
            </motion.p>
          )}
        </AnimatePresence>

        <ul className="-mx-1 mt-6 flex min-h-0 [mask-image:linear-gradient(to_bottom,black_calc(100%-2.5rem),transparent)] w-[calc(100%+0.5rem)] flex-1 flex-col gap-5 overflow-y-auto overflow-x-hidden px-1 py-1 lg:grid lg:auto-rows-min lg:grid-cols-2 lg:gap-x-6" aria-label="Participants">
          <AnimatePresence initial={false}>
            {participants.map((participant) => (
              <motion.li
                key={participant}
                layout
                initial={{ opacity: 0, x: -40, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 60, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="flex h-[60px] shrink-0 items-center justify-between gap-4 rounded-2xl border border-carte bg-primary px-[18px]"
              >
                <span className="min-w-0 truncate font-serif text-[30px] font-semibold text-carte">
                  {participant}
                </span>

                <motion.button
                  type="button"
                  aria-label={`Retirer ${participant}`}
                  onClick={() => retirerParticipant(participant)}
                  whileTap={{ scale: 0.8 }}
                  whileHover={{ rotate: 90 }}
                  className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-white"
                >
                  <X size={14} strokeWidth={3.5} />
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="mx-auto w-full shrink-0 pt-4 lg:max-w-md">
          <p className="mb-3 text-center text-sm text-background/80" aria-live="polite">
            {manquants > 0
              ? `Encore ${manquants} participant${manquants > 1 ? 's' : ''} pour lancer le tirage`
              : `${participants.length} participants, c’est parti !`}
          </p>

          <motion.div whileTap={manquants === 0 ? { scale: 0.97 } : undefined}>
            <Button onClick={onTirage} disabled={manquants > 0}>
              Lancer le tirage
            </Button>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
