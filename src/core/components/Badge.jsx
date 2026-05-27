// src/core/components/Badge.jsx
// Reusable badge/tag component. Variant drives colour.

export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default:  'bg-[var(--bg-secondary)] text-[var(--text-secondary)]',
    green:    'bg-[var(--green-bg)] text-[var(--green)]',
    red:      'bg-[var(--red-bg)] text-[var(--red)]',
    amber:    'bg-[var(--amber-bg)] text-[var(--amber)]',
    blue:     'bg-[var(--accent-bg)] text-[var(--accent)]',
  }

  return (
    <span className={`
      inline-flex items-center px-2 py-0.5 rounded-full
      text-[11px] font-medium whitespace-nowrap
      ${variants[variant] || variants.default}
      ${className}
    `}>
      {children}
    </span>
  )
}

// Convenience wrapper that maps session name → correct colour class
export function SessionBadge({ session }) {
  const cls = 'session-' + (session || '').toLowerCase().replace(/[^a-z]/g, '')
  return (
    <span className={`
      inline-flex items-center px-2 py-0.5 rounded-full
      text-[11px] font-medium whitespace-nowrap ${cls}
    `}>
      {session || '—'}
    </span>
  )
}