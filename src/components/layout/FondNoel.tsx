import { motion, useReducedMotion } from 'motion/react'
import { asset } from '@/lib/asset'

/** Taille d'un motif de neige, comme dans la maquette Figma (701 px). */
const TAILLE_MOTIF = 701

/**
 * Fond de neige de la maquette, qui tombe en boucle (animation pilotée par Motion).
 * Le motif se répète : on le fait descendre d'une hauteur de motif, puis la boucle recommence sans saut visible.
 */
export function FondNoel() {
  const reduireAnimations = useReducedMotion()

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-0"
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
