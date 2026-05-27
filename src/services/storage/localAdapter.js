// src/services/storage/localAdapter.js
//
// Local storage adapter — implements the StorageAdapter interface using
// localStorage for trade data and IndexedDB for screenshots.
//
// localStorage: fast, synchronous-feel, fine for trade metadata
// IndexedDB:    handles binary/large data (screenshots) without hitting
//               the ~5MB localStorage quota that killed the prototype
//
// This adapter is active when VITE_STORAGE_ADAPTER=local (the default).

import { SAMPLE_TRADES } from '../../config/constants'

const TRADES_KEY = 'edgejournal_trades'
const DB_NAME    = 'edgejournal_db'
const DB_VERSION = 1
const STORE_NAME = 'screenshots'

// ─── IndexedDB helpers ────────────────────────────────────────────────────────

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)

    req.onupgradeneeded = (e) => {
      const db = e.target.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }

    req.onsuccess = (e) => resolve(e.target.result)
    req.onerror   = (e) => reject(e.target.error)
  })
}

function dbGet(db, key) {
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(STORE_NAME, 'readonly')
    const req = tx.objectStore(STORE_NAME).get(key)
    req.onsuccess = (e) => resolve(e.target.result)
    req.onerror   = (e) => reject(e.target.error)
  })
}

function dbPut(db, value) {
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(STORE_NAME, 'readwrite')
    const req = tx.objectStore(STORE_NAME).put(value)
    req.onsuccess = () => resolve()
    req.onerror   = (e) => reject(e.target.error)
  })
}

function dbDelete(db, key) {
  return new Promise((resolve, reject) => {
    const tx  = db.transaction(STORE_NAME, 'readwrite')
    const req = tx.objectStore(STORE_NAME).delete(key)
    req.onsuccess = () => resolve()
    req.onerror   = (e) => reject(e.target.error)
  })
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload  = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// ─── Adapter implementation ───────────────────────────────────────────────────

export const localAdapter = {

  // Returns all trades. Seeds with SAMPLE_TRADES on first ever load.
  async getTrades() {
    try {
      const raw = localStorage.getItem(TRADES_KEY)
      if (raw) {
        const trades = JSON.parse(raw)
        // Ensure every trade has a screenshots array (backward compat)
        return trades.map(t => ({ ...t, screenshots: t.screenshots || [] }))
      }
      // First load — seed with sample data and persist
      localStorage.setItem(TRADES_KEY, JSON.stringify(SAMPLE_TRADES))
      return [...SAMPLE_TRADES]
    } catch (err) {
      console.error('[localAdapter] getTrades error:', err)
      return [...SAMPLE_TRADES]
    }
  },

  // Upserts a trade (insert if new id, replace if existing).
  async saveTrade(trade) {
    try {
      const raw    = localStorage.getItem(TRADES_KEY)
      const trades = raw ? JSON.parse(raw) : []
      const idx    = trades.findIndex(t => t.id === trade.id)

      if (idx > -1) {
        trades[idx] = trade
      } else {
        trades.push(trade)
      }

      localStorage.setItem(TRADES_KEY, JSON.stringify(trades))
      return trade
    } catch (err) {
      console.error('[localAdapter] saveTrade error:', err)
      throw err
    }
  },

  // Removes a trade by id.
  async deleteTrade(id) {
    try {
      const raw    = localStorage.getItem(TRADES_KEY)
      const trades = raw ? JSON.parse(raw) : []
      const filtered = trades.filter(t => t.id !== id)
      localStorage.setItem(TRADES_KEY, JSON.stringify(filtered))
    } catch (err) {
      console.error('[localAdapter] deleteTrade error:', err)
      throw err
    }
  },

  // Saves a screenshot file to IndexedDB.
  // Returns a screenshot metadata object { id, tradeId, base64, uploadedAt }.
  async saveScreenshot(tradeId, file) {
    try {
      if (file.size > 2 * 1024 * 1024) {
        throw new Error('Screenshot must be under 2MB')
      }

      const base64      = await fileToBase64(file)
      const screenshotId = `ss_${Date.now()}_${Math.random().toString(36).slice(2)}`
      const screenshot  = {
        id:         screenshotId,
        tradeId,
        base64,
        uploadedAt: new Date().toISOString(),
      }

      const db = await openDB()
      await dbPut(db, screenshot)

      return screenshot
    } catch (err) {
      console.error('[localAdapter] saveScreenshot error:', err)
      throw err
    }
  },

  // Removes a screenshot from IndexedDB by its id.
  async deleteScreenshot(tradeId, screenshotId) {
    try {
      const db = await openDB()
      await dbDelete(db, screenshotId)
    } catch (err) {
      console.error('[localAdapter] deleteScreenshot error:', err)
      throw err
    }
  },

  // Wipes all trade data and screenshots. Used by Settings > Reset.
  async clearAll() {
    try {
      localStorage.removeItem(TRADES_KEY)
      const db  = await openDB()
      const tx  = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).clear()
    } catch (err) {
      console.error('[localAdapter] clearAll error:', err)
      throw err
    }
  },
}