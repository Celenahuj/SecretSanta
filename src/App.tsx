import { AnimatePresence, motion } from 'motion/react'
import { EcranAccueil } from '@/components/ecran/EcranAccueil'
import { EcranParticipants } from '@/components/ecran/EcranParticipants'
import { EcranTirage } from '@/components/ecran/EcranTirage'
import { FondNoel } from '@/components/layout/FondNoel'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { tirerAuSort, type Resultats } from '@/lib/tirage'

type Ecran = 'accueil' | 'participants' | 'tirage'

/** Tout l'état de la session, sauvegardé d'un bloc dans le localStorage. */
type Session = {
  ecran: Ecran
  participants: string[]
  resultats: Resultats | null
  /** Participants ayant déjà découvert leur destinataire. */
  dejaVus: string[]
}

const SESSION_VIDE: Session = {
  ecran: 'accueil',
  participants: [],
  resultats: null,
  dejaVus: [],
}

/**
 * Composant racine : SPA à 3 écrans, sans routeur.
 * L'écran courant fait partie de l'état, ce qui permet de reprendre
 * exactement là où on en était après un rechargement.
 */
export function App() {
  const [session, setSession] = useLocalStorage<Session>('secret-santa:session', SESSION_VIDE)

  // Sécurité : pas d'écran de tirage sans résultats (ex. stockage modifié à la main)
  const ecran = session.ecran === 'tirage' && !session.resultats ? 'participants' : session.ecran

  function allerA(nouvelEcran: Ecran) {
    setSession((s) => ({ ...s, ecran: nouvelEcran }))
  }

  function modifierParticipants(participants: string[]) {
    // Toute modification de la liste invalide un éventuel tirage précédent
    setSession((s) => ({ ...s, participants, resultats: null, dejaVus: [] }))
  }

  function lancerTirage() {
    setSession((s) => ({
      ...s,
      ecran: 'tirage',
      resultats: tirerAuSort(s.participants),
      dejaVus: [],
    }))
  }

  function marquerCommeVu(participant: string) {
    setSession((s) =>
      s.dejaVus.includes(participant) ? s : { ...s, dejaVus: [...s.dejaVus, participant] },
    )
  }

  function quitterTirage() {
    setSession((s) => ({ ...s, ecran: 'participants', resultats: null, dejaVus: [] }))
  }

  function recommencer() {
    setSession(SESSION_VIDE)
  }

  return (
    <>
      {/* Neige commune à tous les écrans (fond de la page) : elle ne disparaît pas pendant les transitions */}
      <FondNoel />

      <AnimatePresence mode="wait">
        <motion.div
          key={ecran}
          className="relative z-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {ecran === 'accueil' && <EcranAccueil onCommencer={() => allerA('participants')} />}

          {ecran === 'participants' && (
            <EcranParticipants
              participants={session.participants}
              onParticipantsChange={modifierParticipants}
              onRetour={() => allerA('accueil')}
              onTirage={lancerTirage}
            />
          )}

          {ecran === 'tirage' && session.resultats && (
            <EcranTirage
              participants={session.participants}
              resultats={session.resultats}
              dejaVus={session.dejaVus}
              onVu={marquerCommeVu}
              onRetour={quitterTirage}
              onRecommencer={recommencer}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
