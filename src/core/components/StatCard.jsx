// src/core/components/StatCard.jsx
// Reusable metric display card used on Dashboard and Analytics.

export function StatCard({ label, value, sub, valueColor }) {
  const colorClass =
    valueColor === 'green' ? 'text-[var(--green)]' :
    valueColor === 'red'   ? 'text-[var(--red)]'   : ''

  return (
    <div className="bg-[var(--bg-secondary)] rounded-[var(--radius)] px-4 py-3.5">
      <div className="text-[11px] text-[var(--text-muted)] uppercase tracking-wide mb-1.5">
        {label}
      </div>
      <div className={`text-[22px] font-medium leading-none ${colorClass}`}>
        {value}
      </div>
      {sub && (
        <div className="text-[11px] text-[var(--text-muted)] mt-1">{sub}</div>
      )}
    </div>
  )
}