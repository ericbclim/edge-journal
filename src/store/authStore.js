// src/store/authStore.js
//
// Global state for authentication.
// Phase 1: user is always null, isAuthenticated always false.
// Phase 3: this store will call authService on app init and
//          on Supabase auth state change events.

import { create } from 'zustand'
import { getCurrentUser, signIn, signOut, signUp } from '../services/authService'

export const useAuthStore = create((set) => ({

  // ── State ──────────────────────────────────────────────────────────────────
  user:            null,
  isAuthenticated: false,
  isLoading:       false,
  error:           null,

  // ── Actions ────────────────────────────────────────────────────────────────

  // Called once on app init — checks for existing session
  init: async () => {
    set({ isLoading: true })
    try {
      const user = await getCurrentUser()
      set({ user, isAuthenticated: !!user, isLoading: false })
    } catch (err) {
      set({ error: err.message, isLoading: false })
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const user = await signIn(email, password)
      set({ user, isAuthenticated: !!user, isLoading: false })
    } catch (err) {
      set({ error: err.message, isLoading: false })
      throw err
    }
  },

  register: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const user = await signUp(email, password)
      set({ user, isAuthenticated: !!user, isLoading: false })
    } catch (err) {
      set({ error: err.message, isLoading: false })
      throw err
    }
  },

  logout: async () => {
    set({ isLoading: true })
    try {
      await signOut()
      set({ user: null, isAuthenticated: false, isLoading: false })
    } catch (err) {
      set({ error: err.message, isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))