import { ArrowLeft } from 'lucide-react'

type Props = {
  onClick: () => void
}

export function BoutonRetour({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Retour"
      className="absolute left-5 top-5 z-20 flex size-11 items-center justify-center rounded-full border border-background bg-primary text-background"
    >
      <ArrowLeft size={22} />
    </button>
  )
}