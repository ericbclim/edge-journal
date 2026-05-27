// src/services/storage/StorageAdapter.js
//
// This file defines the contract (interface) that ALL storage adapters must follow.
// Whether we're using localStorage today or Supabase in Phase 3, both adapters
// implement exactly these method signatures.
//
// This is what makes the cloud migration a config change, not a refactor.

/**
 * @typedef {Object} Trade
 * @property {string}   id
 * @property {string}   instrument
 * @property {string}   direction       - 'Long' | 'Short'
 * @property {number}   entry
 * @property {number}   exit
 * @property {number}   sl
 * @property {number}   tp
 * @property {number}   lots
 * @property {number}   pnl
 * @property {number}   commission
 * @property {string}   open_time       - ISO 8601
 * @property {string}   close_time      - ISO 8601
 * @property {string}   session
 * @property {string[]} setup
 * @property {string}   emotion
 * @property {string}   notes
 * @property {number}   rating          - 1–5
 * @property {string}   status          - 'Closed' | 'Open'
 * @property {Object[]} screenshots
 */

/**
 * StorageAdapter interface — every adapter must implement these methods.
 *
 * getTrades()              → Promise<Trade[]>
 * saveTrade(trade)         → Promise<Trade>
 * deleteTrade(id)          → Promise<void>
 * saveScreenshot(tradeId, file) → Promise<string>   returns URL or base64
 * deleteScreenshot(tradeId, screenshotId) → Promise<void>
 * clearAll()               → Promise<void>
 */

export const ADAPTER_INTERFACE = [
  'getTrades',
  'saveTrade',
  'deleteTrade',
  'saveScreenshot',
  'deleteScreenshot',
  'clearAll',
]