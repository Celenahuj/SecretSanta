import { useEffect, useState } from 'react'

/**
 * Comme `useState`, mais la valeur est sauvegardée dans le localStorage :
 * la session (liste + tirage) survit à un rechargement de la page.
 */
export function useLocalStorage<T>(cle: string, valeurInitiale: T) {
  const [valeur, setValeur] = useState<T>(() => {
    try {
      const sauvegarde = localStorage.getItem(cle)
      return sauvegarde ? (JSON.parse(sauvegarde) as T) : valeurInitiale
    } catch {
      // JSON corrompu ou stockage indisponible (navigation privée) : on repart de zéro
      return valeurInitiale
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(cle, JSON.stringify(valeur))
    } catch {
      // Stockage plein ou bloqué : l'application reste utilisable sans persistance
    }
  }, [cle, valeur])

  return [valeur, setValeur] as const
}
