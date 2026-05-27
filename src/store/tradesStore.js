// src/store/tradesStore.js
//
// Global state for all trade data.
// Components read trades from here — they never call tradeService directly.
// Actions in this store call tradeService and then update local state.

import { create } from 'zustand'
import {
  getTrades,
  getClosedTrades,
  createTrade,
  updateTrade,
  deleteTrade,
  importTrades,
  resetToSample,
  exportAsCSV,
  exportAsJSON,
} from '../services/tradeService'

export const useTradesStore = create((set, get) => ({

  // ── State ──────────────────────────────────────────────────────────────────
  trades:     [],
  isLoading:  false,
  error:      null,

  // ── Selectors (derived state) ───────────────────────────────────────────────
  closedTrades: () => get().trades.filter(t => t.status === 'Closed'),

  // ── Actions ────────────────────────────────────────────────────────────────

  // Load all trades from storage into the store
  loadTrades: async () => {
    set({ isLoading: true, error: null })
    try {
      const trades = await getTrades()
      set({ trades, isLoading: false })
    } catch (err) {
      set({ error: err.message, isLoading: false })
    }
  },

  // Create a new trade
  addTrade: async (tradeData) => {
    set({ isLoading: true, error: null })
    try {
      const trade = await createTrade(tradeData)
      set(state => ({
        trades: [trade, ...state.trades],
        isLoading: false,
      }))
      return trade
    } catch (err) {
      set({ error: err.message, isLoading: false })
      throw err
    }
  },

  // Update an existing trade
  editTrade: async (id, updates) => {
    set({ isLoading: true, error: null })
    try {
      const trade = await updateTrade(id, updates)
      set(state => ({
        trades: state.trades.map(t => t.id === id ? trade : t),
        isLoading: false,
      }))
      return trade
    } catch (err) {
      set({ error: err.message, isLoading: false })
      throw err
    }
  },

  // Delete a trade
  removeTrade: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await deleteTrade(id)
      set(state => ({
        trades: state.trades.filter(t => t.id !== id),
        isLoading: false,
      }))
    } catch (err) {
      set({ error: err.message, isLoading: false })
      throw err
    }
  },

  // Bulk import trades from CSV/JSON
  bulkImport: async (incomingTrades) => {
    set({ isLoading: true, error: null })
    try {
      const result = await importTrades(incomingTrades)
      // Reload from storage to get fresh state after import
      const trades = await getTrades()
      set({ trades, isLoading: false })
      return result
    } catch (err) {
      set({ error: err.message, isLoading: false })
      throw err
    }
  },

  // Reset to sample data
  reset: async () => {
    set({ isLoading: true, error: null })
    try {
      await resetToSample()
      const trades = await getTrades()
      set({ trades, isLoading: false })
    } catch (err) {
      set({ error: err.message, isLoading: false })
      throw err
    }
  },

  // Export helpers — these don't mutate state, just trigger downloads
  downloadCSV: async () => {
    const csv = await exportAsCSV()
    triggerDownload(csv, 'trades.csv', 'text/csv')
  },

  downloadJSON: async () => {
    const json = await exportAsJSON()
    triggerDownload(json, 'edgejournal-backup.json', 'application/json')
  },

  // Clear any error state
  clearError: () => set({ error: null }),
}))

// ── Internal helper ────────────────────────────────────────────────────────────

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')
  a.href     = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}