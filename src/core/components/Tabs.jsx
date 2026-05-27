// src/core/components/Tabs.jsx

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="
      flex gap-0.5 p-1 rounded-[var(--radius)]
      bg-[var(--bg-secondary)] mb-5
    ">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            px-3.5 py-1.5 rounded-[6px] text-[12px] font-medium
            border-none cursor-pointer transition-all duration-150
            ${active === tab.id
              ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm border border-[var(--border)]'
              : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}