// src/store/uiStore.js
//
// Global state for UI concerns — theme, sidebar, modals.
// Keeps UI state out of individual components so it persists
// across navigation and is accessible from anywhere.

import { create } from 'zustand'

const THEME_KEY = 'edgejournal_theme'

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'light'
  } catch {
    return 'light'
  }
}

function applyTheme(theme) {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {}
}

export const useUIStore = create((set, get) => ({

  // ── State ──────────────────────────────────────────────────────────────────
  theme:          getSavedTheme(),
  sidebarOpen:    true,   // desktop default
  activeModal:    null,   // 'addTrade' | 'editTrade' | null
  modalTradeId:   null,   // id of trade being edited, null for new trade

  // ── Theme ──────────────────────────────────────────────────────────────────
  initTheme: () => {
    const theme = getSavedTheme()
    applyTheme(theme)
    set({ theme })
  },

  setTheme: (theme) => {
    applyTheme(theme)
    set({ theme })
  },

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    set({ theme: next })
  },

  // ── Sidebar ────────────────────────────────────────────────────────────────
  toggleSidebar:  () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  // ── Modals ─────────────────────────────────────────────────────────────────
  openAddTradeModal:  () => set({ activeModal: 'addTrade',  modalTradeId: null }),
  openEditTradeModal: (id) => set({ activeModal: 'editTrade', modalTradeId: id }),
  closeModal:         () => set({ activeModal: null, modalTradeId: null }),
}))