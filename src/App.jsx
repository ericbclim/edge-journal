// src/App.jsx
import { useEffect }            from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useUIStore }           from './store/uiStore'
import { useTradesStore }       from './store/tradesStore'
import { useAuthStore }         from './store/authStore'
import { AppShell }             from './core/layouts/AppShell'
import { ROUTES }               from './config/routes'

// Page placeholders — we'll replace these in Steps 6 & 7
const Placeholder = ({ name }) => (
  <div style={{ padding: '2rem' }}>
    <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{name}</h1>
    <p style={{ color: 'var(--text-muted)' }}>Coming in Step 6...</p>
  </div>
)

export default function App() {
  const initTheme  = useUIStore(s => s.initTheme)
  const loadTrades = useTradesStore(s => s.loadTrades)
  const initAuth   = useAuthStore(s => s.init)

  // Initialise theme, trades, and auth on first mount
  useEffect(() => {
    initTheme()
    loadTrades()
    initAuth()
  }, [])

  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path={ROUTES.DASHBOARD}    element={<Placeholder name="Dashboard" />} />
          <Route path={ROUTES.TRADE_LOG}    element={<Placeholder name="Trade Log" />} />
          <Route path={ROUTES.ANALYTICS}    element={<Placeholder name="Analytics" />} />
          <Route path={ROUTES.JOURNAL}      element={<Placeholder name="Journal" />} />
          <Route path={ROUTES.INTEGRATIONS} element={<Placeholder name="Integrations" />} />
          <Route path={ROUTES.SETTINGS}     element={<Placeholder name="Settings" />} />
          <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}