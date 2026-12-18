import { motion, useReducedMotion } from 'motion/react'
import { asset } from '@/lib/asset'

/** Taille d'un motif de neige, comme dans la maquette Figma (701 px). */
const TAILLE_MOTIF = 701

/**
 * Fond de neige de la maquette, qui tombe en boucle (animation pilotée par Motion).
 * Couche fixe et unique pour toute l'application : elle couvre l'écran même quand
 * la barre de Safari se replie, et reste en place pendant les changements d'écran.
 * Le motif se répète : on le fait descendre d'une hauteur de motif, puis la boucle recommence sans saut visible.
 */
export function FondNoel() {
  const reduireAnimations = useReducedMotion()

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh"
      aria-hidden="true"
      style={{
        backgroundImage: `url(${asset('images/neige.png')})`,
        backgroundSize: `${TAILLE_MOTIF}px`,
        backgroundRepeat: 'repeat',
        backgroundPositionX: '-100px',
      }}
      initial={{ backgroundPositionY: '0px' }}
      animate={reduireAnimations ? undefined : { backgroundPositionY: `${TAILLE_MOTIF}px` }}
      transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
    />
  )
}
