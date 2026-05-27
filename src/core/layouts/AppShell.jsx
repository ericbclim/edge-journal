// src/core/layouts/AppShell.jsx
// The main app frame: sidebar (desktop) + bottom nav (mobile) + content area.

import { NavLink, useNavigate } from 'react-router-dom'
import { useUIStore }           from '../../store/uiStore'
import { ROUTES }               from '../../config/routes'

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',  path: ROUTES.DASHBOARD,    icon: '⊞' },
  { id: 'tradelog',     label: 'Trade Log',  path: ROUTES.TRADE_LOG,    icon: '☰' },
  { id: 'analytics',    label: 'Analytics',  path: ROUTES.ANALYTICS,    icon: '↗' },
  { id: 'journal',      label: 'Journal',    path: ROUTES.JOURNAL,      icon: '✎' },
  { id: 'integrations', label: 'Integrations',path: ROUTES.INTEGRATIONS, icon: '⇄' },
  { id: 'settings',     label: 'Settings',   path: ROUTES.SETTINGS,     icon: '⚙' },
]

export function AppShell({ children }) {
  const { theme, toggleTheme } = useUIStore()

  const navLinkClass = ({ isActive }) => `
    flex items-center gap-2.5 px-5 py-2 cursor-pointer text-[13px]
    transition-colors duration-150
    ${isActive
      ? 'bg-[var(--accent-bg)] text-[var(--accent)] font-medium'
      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
    }
  `

  return (
    <div className="flex min-h-screen bg-[var(--bg-page)]">

      {/* ── Sidebar (desktop) ──────────────────────────────────────────── */}
      <nav className="
        hidden md:flex flex-col
        w-[200px] bg-[var(--bg-surface)]
        border-r border-[var(--border)]
        fixed top-0 left-0 bottom-0 z-40
      ">
        {/* Logo */}
        <div className="
          px-5 py-4 text-[15px] font-medium
          border-b border-[var(--border)]
        ">
          Edge<span className="text-[var(--accent)]">Journal</span>
        </div>

        {/* Nav links */}
        <div className="flex-1 py-2">
          {NAV_ITEMS.map(item => (
            <NavLink key={item.id} to={item.path} className={navLinkClass}>
              <span className="text-base w-4 text-center">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Theme toggle */}
        <div className="px-5 py-4 border-t border-[var(--border)]">
          <div className="
            flex items-center gap-1
            bg-[var(--bg-secondary)] rounded-full p-1
            border border-[var(--border)]
          ">
            {['light', 'dark'].map(t => (
              <button
                key={t}
                onClick={() => toggleTheme()}
                className={`
                  flex-1 py-1 px-2 rounded-full text-[11px] font-medium
                  border-none cursor-pointer transition-all duration-150
                  capitalize
                  ${theme === t
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'bg-transparent text-[var(--text-muted)]'
                  }
                `}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Main content ───────────────────────────────────────────────── */}
      <main className="
        flex-1 md:ml-[200px]
        p-6 pb-24 md:pb-6
        min-h-screen
      ">
        {children}
      </main>

      {/* ── Bottom nav (mobile) ────────────────────────────────────────── */}
      <nav className="
        md:hidden fixed bottom-0 left-0 right-0 z-40
        bg-[var(--bg-surface)] border-t border-[var(--border)]
        px-2 py-2
      ">
        <div className="flex justify-around">
          {NAV_ITEMS.slice(0, 5).map(item => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `
                flex flex-col items-center gap-0.5 px-3 py-1
                text-[10px] rounded-[var(--radius)]
                ${isActive
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--text-muted)]'
                }
              `}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

    </div>
  )
}