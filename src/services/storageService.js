// src/services/storageService.js
//
// The storage facade — the single decision point that routes all storage
// operations to the correct adapter based on VITE_STORAGE_ADAPTER.
//
// Every other service (tradeService, screenshotService) imports from HERE,
// never directly from an adapter. This is what makes swapping backends
// a one-line environment variable change.

import { localAdapter }    from './storage/localAdapter'
import { supabaseAdapter } from './storage/supabaseAdapter'

const adapter = import.meta.env.VITE_STORAGE_ADAPTER === 'supabase'
  ? supabaseAdapter
  : localAdapter

export default adapter