import type { ButtonHTMLAttributes } from 'react'

/** Bouton principal de l'application (3 variantes de couleur issues de la maquette). */
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'creme' | 'rouge' | 'vert'
}

export function Button({
  variant = 'creme',
  className = '',
  type = 'button',
  children,
  ...props
}: Props) {
  const variants = {
    creme: 'bg-button text-primary',
    rouge: 'bg-rouge-bouton text-background',
    vert: 'bg-primary text-carte',
  }

  return (
    <button
      type={type}
      className={`
        flex min-h-12 w-full items-center justify-center
        rounded-[10px] px-[18px] py-4
        text-center font-sans text-base font-semibold uppercase
        transition-colors
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}