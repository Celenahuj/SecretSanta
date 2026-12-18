import { motion, useReducedMotion, type TargetAndTransition, type Transition } from 'motion/react'
import { asset } from '@/lib/asset'

/**
 * Composition de l'accueil, reproduite depuis la maquette Figma.
 * Chaque élément est décrit par le centre et la taille de son SVG dans le cadre Figma (px).
 *
 * Horizontalement, la composition occupe exactement la largeur du bouton :
 * les éléments de la maquette s'étendent de x = 0 à x = 418,6 px, c'est notre largeur de référence.
 *
 * Verticalement, la maquette va du haut du 1er « ho » (y = 36) au bas du 3e (y = 819).
 * Si l'écran est moins haut, les éléments gardent leur taille et se rapprochent :
 * le 1er « ho » touche toujours le haut du cadre, le 3e toujours le bas.
 */
const LARGEUR = 418.6

/** 1 px de la maquette, exprimé en unité CSS relative à la largeur du cadre (cqw). */
const PX = 100 / LARGEUR

/** Repères verticaux : centre et demi-hauteur du 1er et du 3e « ho » (boîtes après rotation). */
const HAUT = { cy: 176.9, demi: 140.9 }
const BAS = { cy: 711.8, demi: 107.2 }

/**
 * Position verticale du centre d'un élément.
 * Entre les deux repères, l'espace disponible (100 % moins les demi-hauteurs des repères)
 * est réparti proportionnellement aux positions de la maquette.
 */
function centreVertical(cy: number) {
  const ratio = (cy - HAUT.cy) / (BAS.cy - HAUT.cy)
  return `calc(${HAUT.demi * PX}cqw + ${ratio} * (100% - ${(HAUT.demi + BAS.demi) * PX}cqw))`
}

type Element = {
  nom: string
  /** Centre de l'élément dans le cadre Figma (px). */
  cx: number
  cy: number
  /** Taille du SVG (px). */
  l: number
  h: number
  /** Rotation appliquée dans Figma (degrés). */
  rotation?: number
  /** Animation d'apparition. */
  entree: { initial: TargetAndTransition; animate: TargetAndTransition; transition: Transition }
  /** Animation en boucle, une fois l'élément apparu. */
  boucle?: { animate: TargetAndTransition; transition: Transition; origine?: string }
  /** Réaction au survol / toucher. */
  interactif?: boolean
}

const RESSORT = { type: 'spring', stiffness: 260, damping: 14 } as const

/** Les « ho » arrivent comme des tampons : grands, puis écrasés sur la page. */
function tampon(delai: number, rotation: number): Element['entree'] {
  return {
    initial: { opacity: 0, scale: 1.8, rotate: rotation * 2 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    transition: { ...RESSORT, stiffness: 320, damping: 16, delay: delai },
  }
}

/** Les traits se « dessinent » grâce à un masque qui se déroule. */
function trace(delai: number, sens: 'droite' | 'bas'): Element['entree'] {
  const depart = sens === 'droite' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 100% 0%)'
  return {
    initial: { clipPath: depart },
    animate: { clipPath: 'inset(0% 0% 0% 0%)' },
    transition: { duration: 0.6, ease: 'easeInOut', delay: delai },
  }
}

/** Les flocons éclosent en tournoyant. */
function eclosion(delai: number): Element['entree'] {
  return {
    initial: { opacity: 0, scale: 0, rotate: -180 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    transition: { ...RESSORT, delay: delai },
  }
}

function tourne(duree: number, sens = 1): Element['boucle'] {
  return { animate: { rotate: 360 * sens }, transition: { duration: duree, repeat: Infinity, ease: 'linear' } }
}

const ELEMENTS: Element[] = [
  { nom: 'ho-1', cx: 169, cy: 176.9, l: 293.66, h: 214.5, rotation: 14.83, entree: tampon(0.1, 14.83) },
  { nom: 'ho-2', cx: 271.3, cy: 445.6, l: 293.66, h: 214.5, rotation: -19.99, entree: tampon(0.35, -19.99) },
  { nom: 'ho-3', cx: 171.2, cy: 711.8, l: 293.66, h: 214.5, entree: tampon(0.6, 10) },

  { nom: 'trait-vague', cx: 233.5, cy: 93.1, l: 130, h: 58.81, entree: trace(0.95, 'droite') },
  { nom: 'trait-ligne', cx: 234, cy: 377.3, l: 80, h: 24.45, entree: trace(1.05, 'droite') },
  { nom: 'trait-parenthese', cx: 340.6, cy: 746.9, l: 32.1, h: 106.43, rotation: -6.42, entree: trace(1.15, 'bas') },

  { nom: 'flocon-grand', cx: 370.3, cy: 115.4, l: 69.44, h: 62.92, rotation: 146.75, entree: eclosion(1.0), boucle: tourne(18) },
  { nom: 'flocon-petit', cx: 41.3, cy: 282, l: 36.99, h: 33.52, rotation: -169.13, entree: eclosion(1.1), boucle: tourne(14, -1) },
  { nom: 'flocon-moyen', cx: 50.1, cy: 540.3, l: 55.59, h: 50.38, rotation: 146.75, entree: eclosion(1.2), boucle: tourne(22) },

  {
    nom: 'boule',
    cx: 344.8, cy: 293.1, l: 128.19, h: 165.33, rotation: 11.22,
    // La boule tombe du haut puis rebondit au bout de son crochet
    entree: { initial: { opacity: 0, y: -260 }, animate: { opacity: 1, y: 0 }, transition: { ...RESSORT, damping: 9, delay: 0.85 } },
    boucle: { animate: { rotate: [-5, 5, -5] }, transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' }, origine: '70% 5%' },
    interactif: true,
  },
  {
    nom: 'cadeau',
    cx: 342.4, cy: 607.1, l: 135.38, h: 130.22,
    entree: { initial: { opacity: 0, scale: 0, rotate: 25 }, animate: { opacity: 1, scale: 1, rotate: 0 }, transition: { ...RESSORT, damping: 10, delay: 1.25 } },
    // Petit frétillement régulier, comme si quelque chose bougeait dedans
    boucle: { animate: { rotate: [0, -6, 6, -4, 0] }, transition: { duration: 0.6, repeat: Infinity, repeatDelay: 2.5, delay: 2 } },
    interactif: true,
  },
  {
    nom: 'chat',
    cx: 102, cy: 434, l: 95, h: 227,
    // Le chat grimpe depuis le bas en s'accrochant au « ho »
    entree: { initial: { opacity: 0, x: -60, y: 120 }, animate: { opacity: 1, x: 0, y: 0 }, transition: { ...RESSORT, damping: 13, delay: 1.45 } },
    boucle: { animate: { y: [0, -6, 0] }, transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 2.2 } },
    interactif: true,
  },
]

/** Convertit une valeur en px du cadre Figma en pourcentage. */
const pc = (valeur: number, total: number) => `${(valeur / total) * 100}%`

export function DecorationsAccueil() {
  const reduireAnimations = useReducedMotion()

  return (
    <div
      className="relative w-full"
      // Jamais plus haut que la maquette : au-delà, les éléments s'écarteraient trop
      style={{ height: `min(100%, ${(819 - 36) * PX}cqw)` }}
      aria-hidden="true"
    >
      {ELEMENTS.map((el) => (
        // 1. Positionnement + rotation de la maquette (statique)
        <div
          key={el.nom}
          className="absolute"
          style={{
            left: pc(el.cx - el.l / 2, LARGEUR),
            // Horizontal : position et taille proportionnelles à la largeur (comme la maquette)
            width: pc(el.l, LARGEUR),
            aspectRatio: `${el.l} / ${el.h}`,
            // Vertical : le centre se répartit dans la hauteur disponible
            top: centreVertical(el.cy),
            translate: '0 -50%',
            rotate: el.rotation ? `${el.rotation}deg` : undefined,
          }}
        >
          {/* 2. Animation d'apparition */}
          <motion.div
            className="size-full"
            initial={reduireAnimations ? false : el.entree.initial}
            animate={el.entree.animate}
            transition={el.entree.transition}
          >
            {/* 3. Animation en boucle + interaction */}
            <motion.img
              src={asset(`images/accueil/${el.nom}.svg`)}
              alt=""
              draggable={false}
              className={`block size-full select-none ${el.interactif ? 'cursor-pointer' : ''}`}
              style={{ transformOrigin: el.boucle?.origine }}
              animate={reduireAnimations ? undefined : el.boucle?.animate}
              transition={el.boucle?.transition}
              whileHover={el.interactif ? { scale: 1.08 } : undefined}
              whileTap={el.interactif ? { scale: 0.9 } : undefined}
            />
          </motion.div>
        </div>
      ))}
    </div>
  )
}
