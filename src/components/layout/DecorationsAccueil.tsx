
import { asset } from '@/lib/asset'
import { motion, useReducedMotion } from 'motion/react'

export function DecorationsAccueil() {
  const reduireAnimations = useReducedMotion()

  return (
    <div className="relative mx-auto aspect-430/780 w-full max-w-[min(27rem,calc((100svh-11rem)*0.55))]
                    md:aspect-1000/450 md:max-w-5xl">

      {/* Premier HO */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="absolute left-[3%] top-[5%] w-[65%]
                   md:top-[25%] md:w-[28%]"
      >
        <img
          src={asset('images/accueil/ho.svg')}
          alt="Ho"
          className="h-auto w-full rotate-12"
        />
      </motion.div>

      {/* Deuxième HO */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute right-[3%] top-[36%] w-[65%]
                   md:left-[36%] md:top-[25%] md:w-[28%]"
      >
        <img
          src={asset('images/accueil/ho.svg')}
          alt="Ho"
          className="h-auto w-full -rotate-12"
        />
      </motion.div>

      {/* Troisième HO */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="absolute bottom-[5%] left-[5%] w-[65%]
                   md:bottom-auto md:left-[69%] md:top-[25%] md:w-[28%]"
      >
        <img
          src={asset('images/accueil/ho.svg')}
          alt="Ho"
          className="h-auto w-full"
        />
      </motion.div>

      {/* Boule de Noël */}
      <motion.div
        animate={{ rotate: reduireAnimations ? 0 : [-8, 8, -8] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute right-[3%] top-[22%] w-[30%] origin-top
                   md:right-[8%] md:top-0 md:w-[12%]"
      >
        <img
          src={asset('images/accueil/boule.svg')}
          alt=""
          className="h-auto w-full"
        />
      </motion.div>

      {/* Chat */}
      <motion.div
        whileHover={{ y: -15, rotate: -5 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="absolute left-[10%] top-[34%] w-[23%] cursor-pointer
                   md:left-[30%] md:top-[35%] md:w-[10%]"
      >
        <img
          src={asset('images/accueil/chat.svg')}
          alt=""
          className="h-auto w-full"
        />
      </motion.div>

      {/* Cadeau */}
      <motion.div
        whileHover={{ rotate: 12, scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="absolute bottom-[23%] right-[4%] w-[30%] cursor-pointer
                   md:bottom-[5%] md:right-[20%] md:w-[13%]"
      >
        <img
          src={asset('images/accueil/cadeau.svg')}
          alt=""
          className="h-auto w-full"
        />
      </motion.div>

      {/* Premier flocon */}
      <motion.div
        animate={{ rotate: reduireAnimations ? 0 : 360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute right-[5%] top-[5%] w-[15%] md:w-[6%]"
      >
        <img
          src={asset('images/accueil/flocon.svg')}
          alt=""
          className="h-auto w-full"
        />
      </motion.div>

      {/* Deuxième flocon */}
      <motion.div
        animate={{ rotate: reduireAnimations ? 0 : -360 }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute bottom-[30%] left-[3%] w-[12%] md:w-[5%]"
      >
        <img
          src={asset('images/accueil/flocon.svg')}
          alt=""
          className="h-auto w-full"
        />
      </motion.div>

      {/* Traits décoratifs */}
      <img
        src={asset('images/accueil/trait1.svg')}
        alt=""
        className="absolute left-[40%] top-[3%] h-auto w-[25%] md:w-[10%]"
      />

      <img
        src={asset('images/accueil/trait2.svg')}
        alt=""
        className="absolute left-[45%] top-[34%] h-auto w-[18%] md:w-[8%]"
      />

      <img
        src={asset('images/accueil/trait3.svg')}
        alt=""
        className="absolute bottom-[5%] right-[12%] h-auto w-[10%] md:w-[4%]"
      />
    </div>
  )
}