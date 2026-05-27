// src/core/components/Button.jsx

export function Button({
  children,
  variant = 'default',
  size = 'md',
  onClick,
  disabled = false,
  type = 'button',
  className = '',
}) {
  const base = `
    inline-flex items-center justify-center font-medium
    rounded-[var(--radius)] border transition-all duration-150
    disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
  `

  const variants = {
    default: `
      bg-[var(--bg-surface)] border-[var(--border)]
      text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]
    `,
    primary: `
      bg-[var(--accent)] border-[var(--accent)]
      text-white hover:opacity-90
    `,
    danger: `
      bg-[var(--bg-surface)] border-[var(--border)]
      text-[var(--red)] hover:bg-[var(--red-bg)]
    `,
    ghost: `
      bg-transparent border-transparent
      text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]
    `,
  }

  const sizes = {
    sm: 'px-2.5 py-1 text-[12px]',
    md: 'px-3.5 py-1.5 text-[13px]',
    lg: 'px-5 py-2 text-[14px]',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`}
    >
      {children}
    </button>
  )
}