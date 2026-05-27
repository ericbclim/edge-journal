// src/core/components/Card.jsx

export function Card({ children, className = '', padding = true }) {
  return (
    <div className={`
      bg-[var(--bg-surface)] border border-[var(--border)]
      rounded-[var(--radius-lg)]
      ${padding ? 'p-5' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className = '' }) {
  return (
    <div className={`
      text-[13px] font-medium text-[var(--text-secondary)] mb-4
      ${className}
    `}>
      {children}
    </div>
  )
}