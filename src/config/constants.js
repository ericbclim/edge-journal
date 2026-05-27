// src/config/constants.js

export const INSTRUMENTS = [
  'EURUSD', 'GBPUSD', 'USDJPY', 'XAUUSD', 'XAGUSD', 'BTCUSDT',
  'ETHUSD', 'USOIL', 'AUDUSD', 'USDCAD', 'NZDUSD',
  'GBPJPY', 'EURCAD',
]

export const ASSET_CLASSES = {
  EURUSD:  'Forex',
  GBPUSD:  'Forex',
  USDJPY:  'Forex',
  AUDUSD:  'Forex',
  USDCAD:  'Forex',
  NZDUSD:  'Forex',
  GBPJPY:  'Forex',
  EURCAD:  'Forex',
  XAUUSD:  'Commodity',
  XAGUSD:  'Commodity',
  USOIL:   'Commodity',
  BTCUSDT: 'Crypto',
  ETHUSD:  'Crypto',
}

export const SESSIONS = [
  'London',
  'New York',
  'Overlap',
  'Asian',
  'Off-Hours',
]

// Session UTC hour ranges — used by metricsService to auto-detect session
export const SESSION_HOURS = {
  Asian:      { start: 0,  end: 8  },
  London:     { start: 8,  end: 12 },
  Overlap:    { start: 12, end: 16 },
  'New York': { start: 16, end: 21 },
}

export const EMOTIONS = [
  'Calm',
  'Disciplined',
  'Anxious',
  'Overconfident',
  'Revenge',
  'FOMO',
  'Patient',
  'Frustrated',
]

export const SETUPS = [
  'Breakout',
  'Trend Follow',
  'Reversal',
  'Range',
  'News Play',
  'Support/Resistance',
  'EMA Cross',
  'ICT/SMC',
]

export const TRADE_DIRECTIONS = ['Long', 'Short']

export const TRADE_OUTCOMES = ['Win', 'Loss', 'Breakeven', 'Partial']

export const TRADE_STATUSES = ['Closed', 'Open']

export const RATINGS = [1, 2, 3, 4, 5]

// Sample trades — used to seed the app on first load
export const SAMPLE_TRADES = [
  {
    id: 't1',
    instrument: 'EURUSD',
    direction: 'Long',
    entry: 1.0845,
    exit: 1.0912,
    sl: 1.0810,
    tp: 1.0920,
    lots: 1.0,
    open_time: '2025-02-03T09:15:00Z',
    close_time: '2025-02-03T13:40:00Z',
    pnl: 670,
    commission: 7,
    setup: ['Breakout', 'EMA Cross'],
    emotion: 'Calm',
    notes: 'Clean breakout above morning range',
    rating: 4,
    status: 'Closed',
    screenshots: [],
  },
  {
    id: 't2',
    instrument: 'XAUUSD',
    direction: 'Short',
    entry: 2035.50,
    exit: 2018.20,
    sl: 2045.00,
    tp: 2010.00,
    lots: 0.5,
    open_time: '2025-02-05T08:30:00Z',
    close_time: '2025-02-05T11:55:00Z',
    pnl: 865,
    commission: 12,
    setup: ['Reversal', 'Support/Resistance'],
    emotion: 'Disciplined',
    notes: 'Gold rejected key resistance',
    rating: 5,
    status: 'Closed',
    screenshots: [],
  },
  {
    id: 't3',
    instrument: 'BTCUSDT',
    direction: 'Long',
    entry: 43200,
    exit: 42800,
    sl: 42500,
    tp: 44500,
    lots: 0.1,
    open_time: '2025-02-06T14:00:00Z',
    close_time: '2025-02-06T18:30:00Z',
    pnl: -400,
    commission: 8,
    setup: ['Trend Follow'],
    emotion: 'Anxious',
    notes: 'Stopped out, trend reversed sharply',
    rating: 2,
    status: 'Closed',
    screenshots: [],
  },
  {
    id: 't4',
    instrument: 'GBPUSD',
    direction: 'Long',
    entry: 1.2634,
    exit: 1.2701,
    sl: 1.2600,
    tp: 1.2720,
    lots: 1.5,
    open_time: '2025-02-10T08:10:00Z',
    close_time: '2025-02-10T12:45:00Z',
    pnl: 1005,
    commission: 10,
    setup: ['ICT/SMC', 'Breakout'],
    emotion: 'Calm',
    notes: 'London session breakout, held to target',
    rating: 5,
    status: 'Closed',
    screenshots: [],
  },
  {
    id: 't5',
    instrument: 'USDJPY',
    direction: 'Short',
    entry: 149.85,
    exit: 150.30,
    sl: 150.50,
    tp: 148.80,
    lots: 1.0,
    open_time: '2025-02-12T13:20:00Z',
    close_time: '2025-02-12T15:10:00Z',
    pnl: -450,
    commission: 7,
    setup: ['Reversal'],
    emotion: 'Overconfident',
    notes: 'Faded too early, momentum still bullish',
    rating: 2,
    status: 'Closed',
    screenshots: [],
  },
  {
    id: 't6',
    instrument: 'XAUUSD',
    direction: 'Long',
    entry: 2052.00,
    exit: 2078.50,
    sl: 2040.00,
    tp: 2085.00,
    lots: 0.5,
    open_time: '2025-02-14T09:05:00Z',
    close_time: '2025-02-14T16:20:00Z',
    pnl: 1325,
    commission: 12,
    setup: ['Trend Follow', 'EMA Cross'],
    emotion: 'Patient',
    notes: 'Trended all day, held conviction',
    rating: 5,
    status: 'Closed',
    screenshots: [],
  },
]