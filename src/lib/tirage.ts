/** Associe chaque participant (offrant) à la personne qui reçoit son cadeau. */
export type Resultats = Record<string, string>

/**
 * Tirage au sort sans auto-attribution.
 *
 * 1. On mélange les participants (Fisher-Yates, chaque ordre est équiprobable).
 * 2. On les place en cercle : chacun offre à la personne qui le suit.
 *
 * Comme il y a au moins 3 personnes et que les noms sont uniques,
 * le suivant d'un participant n'est jamais lui-même : personne ne se tire.
 * Bonus : le cercle unique évite les « petits groupes » fermés (A↔B).
 */
export function tirerAuSort(participants: readonly string[]): Resultats {
  if (participants.length < 3) {
    throw new Error('Un tirage nécessite au moins trois participants.')
  }

  if (new Set(participants.map((p) => p.toLowerCase())).size !== participants.length) {
    throw new Error('Chaque participant doit avoir un nom unique.')
  }

  const ordre = [...participants]

  for (let index = ordre.length - 1; index > 0; index -= 1) {
    const indexAleatoire = Math.floor(Math.random() * (index + 1))
    ;[ordre[index], ordre[indexAleatoire]] = [ordre[indexAleatoire], ordre[index]]
  }

  return Object.fromEntries(
    ordre.map((participant, index) => [participant, ordre[(index + 1) % ordre.length]]),
  )
}
