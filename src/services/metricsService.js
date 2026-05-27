// src/services/metricsService.js
//
// Every metric calculation in the entire application lives here.
// Dashboard, Analytics, and Reporting all call these same functions —
// so the numbers are always identical across pages.
//
// These are pure functions (input → output, no side effects) which
// makes them trivial to unit test and reason about independently.

import { SESSION_HOURS } from '../config/constants'

// ─── Session detection ────────────────────────────────────────────────────────

/**
 * Detects the trading session from an ISO datetime string based on UTC hour.
 * @param {string} isoDatetime
 * @returns {string} session name
 */
export function detectSession(isoDatetime) {
  if (!isoDatetime) return 'Off-Hours'

  const hour = new Date(isoDatetime).getUTCHours()

  for (const [session, { start, end }] of Object.entries(SESSION_HOURS)) {
    if (hour >= start && hour < end) return session
  }

  return 'Off-Hours'
}

// ─── Core metrics ─────────────────────────────────────────────────────────────

/**
 * Calculates all headline metrics from a list of closed trades.
 *
 * @param {Trade[]} trades — should be closed trades only
 * @returns {Object} metrics object
 */
export function calcStats(trades) {
  if (!trades.length) {
    return {
      total:          0,
      wins:           0,
      losses:         0,
      winRate:        0,
      netPnl:         0,
      grossProfit:    0,
      grossLoss:      0,
      profitFactor:   0,
      expectancy:     0,
      maxDrawdown:    0,
      avgRR:          0,
      avgWin:         0,
      avgLoss:        0,
      bestTrade:      0,
      worstTrade:     0,
      totalCommission:0,
      avgTradeLength: 0,
    }
  }

  const wins   = trades.filter(t => t.pnl > 0)
  const losses = trades.filter(t => t.pnl <= 0)

  const grossProfit    = wins.reduce((s, t) => s + t.pnl, 0)
  const grossLoss      = Math.abs(losses.reduce((s, t) => s + t.pnl, 0))
  const totalCommission= trades.reduce((s, t) => s + (t.commission || 0), 0)
  const netPnl         = grossProfit - grossLoss - totalCommission

  const profitFactor = grossLoss > 0
    ? grossProfit / grossLoss
    : grossProfit > 0 ? 999 : 0

  const avgWin  = wins.length   ? grossProfit / wins.length   : 0
  const avgLoss = losses.length ? grossLoss   / losses.length : 0

  const winRate    = (wins.length / trades.length) * 100
  const expectancy = (winRate / 100) * avgWin - ((100 - winRate) / 100) * avgLoss

  const bestTrade  = Math.max(...trades.map(t => t.pnl))
  const worstTrade = Math.min(...trades.map(t => t.pnl))

  // Max drawdown — largest peak-to-trough decline in cumulative equity
  const sorted = [...trades].sort(
    (a, b) => new Date(a.close_time) - new Date(b.close_time)
  )
  let peak = 0, equity = 0, maxDrawdown = 0
  for (const t of sorted) {
    equity += t.pnl - (t.commission || 0)
    if (equity > peak) peak = equity
    const dd = peak - equity
    if (dd > maxDrawdown) maxDrawdown = dd
  }

  // Average R:R ratio
  const rrValues = trades
    .map(t => {
      const risk   = Math.abs(t.entry - t.sl)
      const reward = Math.abs(t.exit  - t.entry)
      return risk > 0 ? reward / risk : null
    })
    .filter(v => v !== null)

  const avgRR = rrValues.length
    ? rrValues.reduce((s, v) => s + v, 0) / rrValues.length
    : 0

  // Average trade length in hours
  const lengths = trades
    .filter(t => t.open_time && t.close_time)
    .map(t => (new Date(t.close_time) - new Date(t.open_time)) / 3600000)

  const avgTradeLength = lengths.length
    ? lengths.reduce((s, v) => s + v, 0) / lengths.length
    : 0

  return {
    total:          trades.length,
    wins:           wins.length,
    losses:         losses.length,
    winRate:        round(winRate, 1),
    netPnl:         round(netPnl, 2),
    grossProfit:    round(grossProfit, 2),
    grossLoss:      round(grossLoss, 2),
    profitFactor:   round(profitFactor, 2),
    expectancy:     round(expectancy, 2),
    maxDrawdown:    round(maxDrawdown, 2),
    avgRR:          round(avgRR, 2),
    avgWin:         round(avgWin, 2),
    avgLoss:        round(avgLoss, 2),
    bestTrade:      round(bestTrade, 2),
    worstTrade:     round(worstTrade, 2),
    totalCommission:round(totalCommission, 2),
    avgTradeLength: round(avgTradeLength, 1),
  }
}

// ─── Equity curve ─────────────────────────────────────────────────────────────

/**
 * Builds the equity curve data points from a list of closed trades.
 * Returns an array sorted by close_time with cumulative P&L at each point.
 *
 * @param {Trade[]} trades
 * @returns {{ date: string, value: number, trade: Trade }[]}
 */
export function calcEquityCurve(trades) {
  const sorted = [...trades].sort(
    (a, b) => new Date(a.close_time) - new Date(b.close_time)
  )

  let cumulative = 0
  return sorted.map(trade => {
    cumulative += trade.pnl - (trade.commission || 0)
    return {
      date:  trade.close_time.slice(0, 10),
      value: round(cumulative, 2),
      trade,
    }
  })
}

// ─── Daily P&L ────────────────────────────────────────────────────────────────

/**
 * Aggregates net P&L by calendar date, for the last N days.
 *
 * @param {Trade[]} trades
 * @param {number}  days  — how many days to return (default 14)
 * @returns {{ date: string, value: number }[]}
 */
export function calcDailyPnl(trades, days = 14) {
  const byDate = {}

  for (const t of trades) {
    const date = t.close_time?.slice(0, 10)
    if (!date) continue
    byDate[date] = (byDate[date] || 0) + t.pnl - (t.commission || 0)
  }

  return Object.keys(byDate)
    .sort()
    .slice(-days)
    .map(date => ({ date, value: round(byDate[date], 2) }))
}

// ─── Session breakdown ────────────────────────────────────────────────────────

/**
 * Breaks down performance metrics by trading session.
 *
 * @param {Trade[]} trades
 * @returns {Record<string, { count, wins, losses, pnl, winRate }>}
 */
export function calcSessionBreakdown(trades) {
  const data = {}

  for (const t of trades) {
    const session = t.session || detectSession(t.open_time)
    if (!data[session]) {
      data[session] = { count: 0, wins: 0, losses: 0, pnl: 0 }
    }
    data[session].count++
    data[session].pnl += t.pnl - (t.commission || 0)
    if (t.pnl > 0) data[session].wins++
    else            data[session].losses++
  }

  // Add derived winRate
  for (const session of Object.keys(data)) {
    const s = data[session]
    s.pnl     = round(s.pnl, 2)
    s.winRate = s.count > 0 ? round((s.wins / s.count) * 100, 1) : 0
  }

  return data
}

// ─── Setup breakdown ──────────────────────────────────────────────────────────

/**
 * Breaks down performance metrics by setup tag.
 *
 * @param {Trade[]} trades
 * @returns {Record<string, { count, wins, losses, pnl, winRate, pnlPerTrade }>}
 */
export function calcSetupBreakdown(trades) {
  const data = {}

  for (const t of trades) {
    for (const setup of (t.setup || [])) {
      if (!data[setup]) {
        data[setup] = { count: 0, wins: 0, losses: 0, pnl: 0 }
      }
      data[setup].count++
      data[setup].pnl += t.pnl - (t.commission || 0)
      if (t.pnl > 0) data[setup].wins++
      else            data[setup].losses++
    }
  }

  for (const setup of Object.keys(data)) {
    const s = data[setup]
    s.pnl        = round(s.pnl, 2)
    s.winRate    = s.count > 0 ? round((s.wins / s.count) * 100, 1) : 0
    s.pnlPerTrade= s.count > 0 ? round(s.pnl / s.count, 2) : 0
  }

  return data
}

// ─── Emotion breakdown ────────────────────────────────────────────────────────

/**
 * Breaks down performance metrics by emotional state.
 *
 * @param {Trade[]} trades
 * @returns {Record<string, { count, pnl, pnlPerTrade }>}
 */
export function calcEmotionBreakdown(trades) {
  const data = {}

  for (const t of trades) {
    if (!t.emotion) continue
    if (!data[t.emotion]) {
      data[t.emotion] = { count: 0, wins: 0, losses: 0, pnl: 0 }
    }
    data[t.emotion].count++
    data[t.emotion].pnl += t.pnl - (t.commission || 0)
    if (t.pnl > 0) data[t.emotion].wins++
    else            data[t.emotion].losses++
  }

  for (const emotion of Object.keys(data)) {
    const e = data[emotion]
    e.pnl        = round(e.pnl, 2)
    e.winRate    = e.count > 0 ? round((e.wins / e.count) * 100, 1) : 0
    e.pnlPerTrade= e.count > 0 ? round(e.pnl / e.count, 2) : 0
  }

  return data
}

// ─── Instrument breakdown ─────────────────────────────────────────────────────

/**
 * Breaks down performance metrics by instrument/pair.
 *
 * @param {Trade[]} trades
 * @returns {Record<string, { count, wins, losses, pnl, winRate }>}
 */
export function calcInstrumentBreakdown(trades) {
  const data = {}

  for (const t of trades) {
    if (!data[t.instrument]) {
      data[t.instrument] = { count: 0, wins: 0, losses: 0, pnl: 0 }
    }
    data[t.instrument].count++
    data[t.instrument].pnl += t.pnl - (t.commission || 0)
    if (t.pnl > 0) data[t.instrument].wins++
    else            data[t.instrument].losses++
  }

  for (const inst of Object.keys(data)) {
    const d = data[inst]
    d.pnl     = round(d.pnl, 2)
    d.winRate = d.count > 0 ? round((d.wins / d.count) * 100, 1) : 0
  }

  return data
}

// ─── Streak calculation ───────────────────────────────────────────────────────

/**
 * Returns current winning and losing streaks from the most recent trades.
 *
 * @param {Trade[]} trades — should be sorted newest-first
 * @returns {{ currentWinStreak: number, currentLossStreak: number,
 *             maxWinStreak: number, maxLossStreak: number }}
 */
export function calcStreaks(trades) {
  const sorted = [...trades].sort(
    (a, b) => new Date(b.close_time) - new Date(a.close_time)
  )

  let currentWinStreak  = 0
  let currentLossStreak = 0
  let maxWinStreak      = 0
  let maxLossStreak     = 0
  let winStreak         = 0
  let lossStreak        = 0
  let countingCurrent   = true

  for (const t of sorted) {
    if (t.pnl > 0) {
      winStreak++
      lossStreak = 0
      if (countingCurrent) { currentWinStreak++;  currentLossStreak = 0 }
    } else {
      lossStreak++
      winStreak = 0
      if (countingCurrent) { currentLossStreak++; currentWinStreak  = 0 }
    }
    countingCurrent = false
    if (winStreak  > maxWinStreak)  maxWinStreak  = winStreak
    if (lossStreak > maxLossStreak) maxLossStreak = lossStreak
  }

  return { currentWinStreak, currentLossStreak, maxWinStreak, maxLossStreak }
}

// ─── Formatting helpers (used across the app) ─────────────────────────────────

/**
 * Formats a number as a USD currency string.
 * @param {number} value
 * @param {boolean} showSign — whether to prepend + for positive values
 * @returns {string}
 */
export function formatCurrency(value, showSign = false) {
  const abs = Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
  if (value < 0)            return `-$${abs}`
  if (showSign && value > 0) return `+$${abs}`
  return `$${abs}`
}

/**
 * Formats an ISO datetime string to a readable local date.
 * @param {string} isoString
 * @returns {string} e.g. "Feb 3, 2025"
 */
export function formatDate(isoString) {
  if (!isoString) return '-'
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

/**
 * Formats a duration in hours to a human-readable string.
 * @param {number} hours
 * @returns {string} e.g. "2h 30m"
 */
export function formatDuration(hours) {
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

// ─── Internal ─────────────────────────────────────────────────────────────────

function round(val, decimals) {
  return Math.round(val * 10 ** decimals) / 10 ** decimals
}