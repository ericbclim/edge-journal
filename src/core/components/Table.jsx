// src/core/components/Table.jsx
// Reusable table primitives. Keeps table styling consistent across modules.

export function Table({ children, className = '' }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full border-collapse text-[12px]">
        {children}
      </table>
    </div>
  )
}

export function Thead({ children }) {
  return <thead>{children}</thead>
}

export function Th({ children, className = '' }) {
  return (
    <th className={`
      text-left px-3 py-2 text-[var(--text-muted)] font-medium
      border-b border-[var(--border)] whitespace-nowrap
      ${className}
    `}>
      {children}
    </th>
  )
}

export function Tbody({ children }) {
  return <tbody>{children}</tbody>
}

export function Tr({ children, onClick, className = '' }) {
  return (
    <tr
      onClick={onClick}
      className={`
        border-b border-[var(--border)] last:border-0
        hover:bg-[var(--bg-secondary)] transition-colors
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </tr>
  )
}

export function Td({ children, className = '' }) {
  return (
    <td className={`
      px-3 py-2 text-[var(--text-primary)] whitespace-nowrap
      ${className}
    `}>
      {children}
    </td>
  )
}