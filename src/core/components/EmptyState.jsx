// src/core/components/EmptyState.jsx
// Shown when a module has no data to display.

export function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-[var(--text-muted)] text-4xl mb-3">📭</div>
      <div className="text-[15px] font-medium text-[var(--text-primary)] mb-1">
        {title}
      </div>
      {description && (
        <div className="text-[13px] text-[var(--text-muted)] mb-4 max-w-xs">
          {description}
        </div>
      )}
      {action}
    </div>
  )
}