import type { ReactNode } from 'react'

/** Pastille de titre des cartes (« PASSE LE TÉLÉPHONE À »…), style de la maquette. */
export function Etiquette({ children }: { children: ReactNode }) {
  return (
    <div className="shrink-0 rounded-[38px] bg-primary px-7 py-2 text-center text-sm font-semibold uppercase text-carte">
      {children}
    </div>
  )
}
