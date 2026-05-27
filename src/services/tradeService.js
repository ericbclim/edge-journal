// src/services/tradeService.js
//
// All trade CRUD operations live here. Modules call these functions —
// they never touch the storage adapter directly.
//
// This layer is also where we handle concerns that apply to every trade
// operation regardless of storage backend: ID generation, session
// auto-detection, data normalisation.

import { v4 as uuidv4 }  from 'uuid'
import storage            from './storageService'
import { detectSession }  from './metricsService'

// ─── Read ─────────────────────────────────────────────────────────────────────

/**
 * Returns all trades, sorted newest-first by open_time.
 * @returns {Promise<Trade[]>}
 */
export async function getTrades() {
  const trades = await storage.getTrades()
  return trades.sort(
    (a, b) => new Date(b.open_time) - new Date(a.open_time)
  )
}

/**
 * Returns only closed trades, sorted newest-first.
 * @returns {Promise<Trade[]>}
 */
export async function getClosedTrades() {
  const trades = await getTrades()
  return trades.filter(t => t.status === 'Closed')
}

/**
 * Returns a single trade by id, or null if not found.
 * @param {string} id
 * @returns {Promise<Trade|null>}
 */
export async function getTradeById(id) {
  const trades = await storage.getTrades()
  return trades.find(t => t.id === id) || null
}

// ─── Write ────────────────────────────────────────────────────────────────────

/**
 * Creates a new trade. Assigns a UUID and auto-detects session if not provided.
 * @param {Partial<Trade>} tradeData
 * @returns {Promise<Trade>}
 */
export async function createTrade(tradeData) {
  const trade = normaliseTrade({
    ...tradeData,
    id:         uuidv4(),
    createdAt:  new Date().toISOString(),
  })
  return storage.saveTrade(trade)
}

/**
 * Updates an existing trade by id.
 * @param {string} id
 * @param {Partial<Trade>} updates
 * @returns {Promise<Trade>}
 */
export async function updateTrade(id, updates) {
  const existing = await getTradeById(id)
  if (!existing) throw new Error(`Trade ${id} not found`)

  const trade = normaliseTrade({ ...existing, ...updates, id })
  return storage.saveTrade(trade)
}

/**
 * Deletes a trade by id.
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function deleteTrade(id) {
  return storage.deleteTrade(id)
}

// ─── Bulk operations ──────────────────────────────────────────────────────────

/**
 * Imports an array of trades (e.g. from CSV). Skips duplicates by id.
 * @param {Trade[]} incomingTrades
 * @returns {Promise<{ imported: number, skipped: number }>}
 */
export async function importTrades(incomingTrades) {
  const existing = await storage.getTrades()
  const existingIds = new Set(existing.map(t => t.id))

  let imported = 0
  let skipped  = 0

  for (const trade of incomingTrades) {
    if (existingIds.has(trade.id)) {
      skipped++
      continue
    }
    const normalised = normaliseTrade({
      ...trade,
      id: trade.id || uuidv4(),
    })
    await storage.saveTrade(normalised)
    imported++
  }

  return { imported, skipped }
}

/**
 * Resets all data to the sample trades (used by Settings > Reset).
 * @returns {Promise<void>}
 */
export async function resetToSample() {
  await storage.clearAll()
  // clearAll wipes the key — getTrades will re-seed on next call
  await storage.getTrades()
}

// ─── Export helpers ───────────────────────────────────────────────────────────

/**
 * Returns trades formatted for CSV export.
 * @returns {Promise<string>} CSV string
 */
export async function exportAsCSV() {
  const trades  = await getClosedTrades()
  const headers = [
    'id','instrument','direction','entry','exit','sl','tp',
    'lots','pnl','commission','open_time','close_time',
    'session','setup','emotion','notes','rating','status',
  ]

  const rows = trades.map(t =>
    headers.map(h => {
      if (h === 'setup') return `"${(t.setup || []).join(';')}"`
      const val = t[h] ?? ''
      return typeof val === 'string' && val.includes(',')
        ? `"${val}"`
        : val
    }).join(',')
  )

  return [headers.join(','), ...rows].join('\n')
}

/**
 * Returns a full JSON backup of all trades.
 * @returns {Promise<string>} JSON string
 */
export async function exportAsJSON() {
  const trades = await getTrades()
  return JSON.stringify(
    { trades, exportedAt: new Date().toISOString() },
    null,
    2
  )
}

// ─── Internal helpers ─────────────────────────────────────────────────────────

/**
 * Normalises a trade object — fills defaults, auto-detects session.
 * Called on every create and update to ensure data consistency.
 */
function normaliseTrade(trade) {
  return {
    screenshots: [],
    commission:  0,
    rating:      3,
    status:      'Closed',
    setup:       [],
    emotion:     '',
    notes:       '',
    ...trade,
    // Auto-detect session from open_time if not explicitly set
    session: trade.session || detectSession(trade.open_time),
  }
}