// src/services/screenshotService.js
//
// All screenshot operations go through here.
// Modules never call the storage adapter for screenshots directly.
//
// In Phase 1: screenshots are stored in IndexedDB via localAdapter.
// In Phase 3: they'll be uploaded to Supabase Storage via supabaseAdapter.
// The module calling this service never needs to know which backend is active.

import storage from './storageService'

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024 // 2MB

/**
 * Uploads a screenshot file and attaches it to a trade.
 * Updates the trade record with the new screenshot metadata.
 *
 * @param {string}  tradeId
 * @param {File}    file
 * @param {Function} updateTradeFn — tradeService.updateTrade, passed in to avoid circular imports
 * @returns {Promise<Object>} the screenshot metadata object
 */
export async function addScreenshot(tradeId, file, updateTradeFn) {
  if (!file) throw new Error('No file provided')

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(
      `File is too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Maximum size is 2MB.`
    )
  }

  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
  if (!validTypes.includes(file.type)) {
    throw new Error('Only JPEG, PNG, GIF and WebP images are supported.')
  }

  // Save to storage (IndexedDB in Phase 1, Supabase Storage in Phase 3)
  const screenshot = await storage.saveScreenshot(tradeId, file)

  // Attach screenshot metadata to the trade record
  // We read the current trade via the passed-in function to get current screenshots
  const { getTradeById } = await import('./tradeService')
  const trade = await getTradeById(tradeId)

  if (trade) {
    const screenshots = [...(trade.screenshots || []), screenshot]
    await updateTradeFn(tradeId, { screenshots })
  }

  return screenshot
}

/**
 * Removes a screenshot from a trade.
 *
 * @param {string}  tradeId
 * @param {string}  screenshotId
 * @param {Function} updateTradeFn — tradeService.updateTrade
 * @returns {Promise<void>}
 */
export async function removeScreenshot(tradeId, screenshotId, updateTradeFn) {
  await storage.deleteScreenshot(tradeId, screenshotId)

  const { getTradeById } = await import('./tradeService')
  const trade = await getTradeById(tradeId)

  if (trade) {
    const screenshots = (trade.screenshots || []).filter(
      s => s.id !== screenshotId
    )
    await updateTradeFn(tradeId, { screenshots })
  }
}

/**
 * Returns the display URL/src for a screenshot.
 * In Phase 1 this is the base64 data URI stored in IndexedDB.
 * In Phase 3 this will be a Supabase Storage public URL.
 *
 * @param {Object} screenshot — screenshot metadata object
 * @returns {string} src attribute value for <img>
 */
export function getScreenshotSrc(screenshot) {
  // Phase 1: base64 data URI
  if (screenshot?.base64) return screenshot.base64
  // Phase 3: Supabase public URL
  if (screenshot?.url)    return screenshot.url
  return ''
}