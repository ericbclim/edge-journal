// src/services/storage/supabaseAdapter.js
//
// Supabase storage adapter — implements the same StorageAdapter interface
// as localAdapter but persists to Supabase (Postgres + Storage).
//
// STATUS: STUB — methods are defined but throw clearly if called before
// Phase 3 wires up the Supabase client and database schema.
//
// To activate: set VITE_STORAGE_ADAPTER=supabase in your .env.local
// and ensure VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY are set.

import { supabase } from '../../config/supabase'

const TRADES_TABLE      = 'trades'
const SCREENSHOTS_BUCKET = 'screenshots'

function assertClient() {
  if (!supabase) {
    throw new Error(
      '[supabaseAdapter] Supabase client is not initialised. ' +
      'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local'
    )
  }
}

export const supabaseAdapter = {

  async getTrades() {
    assertClient()
    const { data, error } = await supabase
      .from(TRADES_TABLE)
      .select('*')
      .order('open_time', { ascending: false })

    if (error) throw error
    return data || []
  },

  async saveTrade(trade) {
    assertClient()
    const { data, error } = await supabase
      .from(TRADES_TABLE)
      .upsert(trade)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async deleteTrade(id) {
    assertClient()
    const { error } = await supabase
      .from(TRADES_TABLE)
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  async saveScreenshot(tradeId, file) {
    assertClient()
    const path = `${tradeId}/${Date.now()}_${file.name}`
    const { error: uploadError } = await supabase.storage
      .from(SCREENSHOTS_BUCKET)
      .upload(path, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from(SCREENSHOTS_BUCKET)
      .getPublicUrl(path)

    return {
      id:         path,
      tradeId,
      url:        data.publicUrl,
      uploadedAt: new Date().toISOString(),
    }
  },

  async deleteScreenshot(tradeId, screenshotId) {
    assertClient()
    const { error } = await supabase.storage
      .from(SCREENSHOTS_BUCKET)
      .remove([screenshotId])

    if (error) throw error
  },

  async clearAll() {
    assertClient()
    // Phase 3: implement user-scoped delete
    throw new Error('[supabaseAdapter] clearAll not implemented yet')
  },
}