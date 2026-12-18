import { useEffect } from 'react'
import { animate, useReducedMotion } from 'motion/react'

/** Taille d'un motif de neige, comme dans la maquette Figma (701 px). */
const TAILLE_MOTIF = 701

/**
 * Fait tomber la neige en boucle (animation pilotée par Motion).
 *
 * La neige est le fond de la page elle-même (`html`, voir styles/index.css) : c'est le seul fond
 * que Safari sur iPhone dessine aussi sous la barre d'état et sous sa barre d'adresse flottante.
 * Ce composant anime simplement sa position verticale ; il reste actif pendant les changements d'écran.
 *
 * Le motif se répète : on le fait descendre d'une hauteur de motif, puis la boucle recommence sans saut visible.
 */
export function FondNoel() {
  const reduireAnimations = useReducedMotion()

  useEffect(() => {
    if (reduireAnimations) return

    const chute = animate(
      document.documentElement,
      { backgroundPositionY: ['0px', `${TAILLE_MOTIF}px`] },
      { duration: 30, ease: 'linear', repeat: Infinity },
    )
    return () => chute.stop()
  }, [reduireAnimations])

  return null
}
