// src/services/authService.js
//
// Authentication service — stub implementation for Phase 1.
// All methods are defined and return sensible defaults so that
// the rest of the app can be written against this interface today,
// and Phase 3 simply replaces the internals with real Supabase Auth calls.
//
// The authStore (Zustand) consumes this service — components never
// call authService directly.

/**
 * Returns the currently authenticated user, or null if not logged in.
 * Phase 1: always returns null (no auth).
 * Phase 3: returns Supabase user object.
 *
 * @returns {Promise<Object|null>}
 */
export async function getCurrentUser() {
  return null
}

/**
 * Signs in with email and password.
 * Phase 1: no-op, returns null.
 * Phase 3: calls supabase.auth.signInWithPassword()
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object|null>}
 */
export async function signIn(email, password) {
  console.info('[authService] signIn called — auth not yet implemented (Phase 3)')
  return null
}

/**
 * Signs up a new user.
 * Phase 1: no-op, returns null.
 * Phase 3: calls supabase.auth.signUp()
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object|null>}
 */
export async function signUp(email, password) {
  console.info('[authService] signUp called — auth not yet implemented (Phase 3)')
  return null
}

/**
 * Signs out the current user.
 * Phase 1: no-op.
 * Phase 3: calls supabase.auth.signOut()
 *
 * @returns {Promise<void>}
 */
export async function signOut() {
  console.info('[authService] signOut called — auth not yet implemented (Phase 3)')
}

/**
 * Returns whether the user is currently authenticated.
 * Phase 1: always false.
 * Phase 3: checks Supabase session.
 *
 * @returns {Promise<boolean>}
 */
export async function isAuthenticated() {
  return false
}