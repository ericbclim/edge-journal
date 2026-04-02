# Trading Journal App - Product Design Document (PDD)

**Version:** 1.0
**Date:** April 2, 2026
**Author:** User
**Status:** Phase 1 Complete

---

## 1. Executive Summary

A personal forex trading journal web application designed to help traders track, analyze, and improve their trading performance. The app provides comprehensive trade logging, performance analytics, and visual reporting tools for solo users managing forex trading accounts.

**Target Users:** Individual forex traders (sole user, no multi-user functionality in MVP)

**Platform:** Responsive web application (desktop & mobile browsers)

**Storage:** Browser localStorage (MVP phase)

---

## 2. Product Vision

Create a clean, intuitive trading journal that empowers traders to:
- Log every trade with full details
- Track performance across multiple metrics
- Identify strengths and weaknesses through analytics
- Make data-driven improvements to trading strategy

**Competitor References:** Tradezella, Edgewonk, Tradervue, SuperTrader, UltraTrader

---

## 3. Core Features

### 3.1 Trade Management

#### Trade Entry Form
Capture the following data for each trade:

| Field | Type | Description |
|-------|------|-------------|
| Currency Pair | Text | e.g., EURUSD, GBPJPY |
| Account Balance | Number | Balance at time of trade |
| Lot Size | Number | Position size in lots |
| Direction | Select | Long / Short |
| Entry Price | Number | Entry price |
| Exit Price | Number | Exit price |
| Stop Loss | Number/Text | SL price or pips |
| Take Profit | Number/Text | TP price or pips |
| Entry Date/Time | DateTime | Trade entry timestamp |
| Exit Date/Time | DateTime | Trade exit timestamp |
| Outcome | Select | Win / Loss / Breakeven / Partial |
| Session | Auto + Override | Asian/London/Overlap/New York/Off-hours |
| Setup Type | Text | Trade setup name (e.g., "Breakout") |
| Screenshot | File Upload | Chart screenshot at entry |
| Notes | Text | Trade journaling notes |

#### Session Auto-Detection
Sessions are automatically detected based on entry time:
- **Asian:** 00:00 - 09:00 UTC
- **London:** 07:00 - 16:00 UTC
- **Overlap:** 12:00 - 16:00 UTC
- **New York:** 13:00 - 22:00 UTC
- **Off-hours:** All other times

Users can manually override auto-detected session if needed.

---

### 3.2 Performance Metrics

#### Real-time Calculations
The app calculates the following metrics automatically:

| Metric | Description |
|--------|-------------|
| Win Rate (%) | Winning trades / Total trades × 100 |
| Profit Factor | Gross Profit / Gross Loss |
| Risk:Reward Ratio | Avg Reward / Avg Risk |
| Expectancy ($/Trade) | (Win% × Avg Win) - (Loss% × Avg Loss) |
| Total P&L ($) | Sum of all trade profits/losses |
| Number of Trades | Total trade count |
| Avg Trade Length | Average duration in hours |
| Best Session | Session with highest profitability |
| Worst Session | Session with lowest profitability |
| Best Day | Most profitable day |
| Worst Day | Least profitable day |
| Max Drawdown | Largest peak-to-trough decline |
| Consecutive Wins | Current winning streak |
| Consecutive Losses | Current losing streak |
| Avg Risk | Average position size |
| Avg Reward | Average profit per trade |

#### Session Performance
Breakdown by trading session:
- Total trades per session
- Win rate per session
- P&L per session
- Risk metrics per session

---

### 3.3 Visualizations & Reports

#### Dashboard View
- Summary cards: Total P&L, Win Rate, Total Trades, Profit Factor
- Equity curve chart
- Recent trades list
- Quick filters (date range, session, pair)

#### Analytics Charts
1. **Equity Curve** - Cumulative P&L over time
2. **Monthly Performance** - P&L broken down by month
3. **Win Rate Over Time** - Win rate trend chart
4. **Setup Performance** - Win rate & P&L by setup type
5. **Session Comparison** - Side-by-session performance
6. **Trade Distribution** - Chart showing trade volume by pair/session

#### Trade List View
- Sortable columns (all trade fields)
- Filter by date range, session, pair, outcome
- Bulk selection for batch operations

---

## 4. User Interface

### 4.1 Design Principles
- Clean and minimalist
- Data-rich but not cluttered
- Easy to read and scan
- Fast load times
- Touch-friendly on mobile

### 4.2 Theme System
- **Dark Theme** (default): Dark background (#0a0c0f) with accent colors
- **Light Theme**: Light background (#f0f2f5) with complementary colors
- **Toggle Switch**: Accessible in settings/header

### 4.3 Layout Structure

#### Desktop Layout
```
┌─────────────────────────────────────┐
│  Header (Logo + Theme Toggle)       │
├─────────────────────────────────────┤
│  Sidebar Navigation                  │
│  ┌─────────────────────────────────┐│
│  │  Main Content Area              ││
│  │  - Dashboard                    ││
│  │  - Add Trade Form               ││
│  │  - Trade List                   ││
│  │  - Reports                      ││
│  │  - Settings                     ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

#### Mobile Layout
```
┌─────────────────────────────┐
│  Header (Logo + Theme)      │
├─────────────────────────────┤
│  Main Content Area          │
├─────────────────────────────┤
│  Bottom Nav                 │
│  [Dashboard][Add][List][...]│
└─────────────────────────────┘
```

### 4.4 Color Palette (Dark Theme)
```css
--bg: #0a0c0f
--surface: #111418
--surface2: #181c22
--border: #242830
--accent: #00e5a0
--accent-dim: rgba(0,229,160,0.12)
--red: #ff4d6d
--green: #00c853
--yellow: #ffd166
--text: #e8edf5
--text-muted: #6b7585
```

---

## 5. Technical Architecture

### 5.1 Tech Stack (MVP)
- **Frontend:** Vanilla HTML/CSS/JavaScript
- **Styling:** Custom CSS with CSS Custom Properties (themes)
- **Charts:** Chart.js (CDN-based)
- **Storage:** localStorage API
- **Icons:** Material Icons or similar

### 5.2 Data Model

#### Trade Object Structure
```javascript
{
  id: string (UUID v4),
  pair: string,
  balance: number,
  lotSize: number,
  direction: 'Long' | 'Short',
  entryPrice: number,
  exitPrice: number,
  stopLoss: number | null,
  takeProfit: number | null,
  entryTime: string (ISO datetime),
  exitTime: string (ISO datetime),
  outcome: 'Win' | 'Loss' | 'Breakeven' | 'Partial',
  session: string,
  setupType: string,
  screenshot: string | null (base64),
  notes: string,
  createdAt: string (ISO datetime)
}
```

#### localStorage Schema
```javascript
// Key: 'tradingJournal_trades'
// Value: Array of Trade objects

// Key: 'tradingJournal_settings'
// Value: {
//   theme: 'dark' | 'light',
//   preferences: {...}
// }
```

### 5.3 File Structure
```
C:/Code/Trading Journal App/
├── index.html
├── css/
│   ├── main.css
│   ├── variables.css
│   └── themes.css
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── metrics.js
│   ├── charts.js
│   └── ui.js
├── assets/
│   ├── icons/
│   └── uploads/
└── PDD.md
```

---

## 6. User Flow

### 6.1 First Visit
1. User lands on app
2. Sees welcome message
3. Dark theme applied (default)
4. Instructions to add first trade

### 6.2 Adding a Trade
1. Click "Add Trade" button
2. Fill in trade details
3. (Optional) Upload screenshot
4. (Optional) Add notes
5. Click "Save Trade"
6. Confirmation message
7. Trade appears in list

### 6.3 Viewing Dashboard
1. Land on dashboard view
2. See summary metrics
3. View equity curve
4. Browse recent trades
5. Click filters to narrow results

---

## 7. MVP Scope

### In Scope for Phase 1 (MVP)
- ✅ All trade data fields
- ✅ All performance metrics
- ✅ All visualizations
- ✅ Dark/Light themes
- ✅ localStorage storage
- ✅ Manual trade entry
- ✅ Trade list with sorting/filtering
- ✅ Dashboard with charts

### Out of Scope for Phase 1
- ❌ MT4 API integration
- ❌ CSV import
- ❌ Export functionality
- ❌ User authentication
- ❌ Cloud sync
- ❌ Advanced analytics

### Future Phases
- **Phase 2:** Add MT4 API integration
- **Phase 3:** CSV import/export
- **Phase 4:** Cloud sync option
- **Phase 5:** Advanced reporting

---

## 8. Success Metrics

The app is successful when:
- Users can easily add trades
- Metrics calculate accurately
- Charts load quickly
- Mobile experience is smooth
- No data loss occurs

---

## 9. Open Questions

### To Be Decided
- [ ] Chart.js version selection
- [ ] Exact equity curve calculation method
- [ ] Setup type tagging system (free text or predefined?)
- [ ] Screenshot max size limit

### Potential Additions (Post-MVP)
- Telegram bot for trade logging
- TradingView webhook integration
- Email summary reports
- Push notifications for alerts

---

## 10. Assumptions

1. User will primarily access from one device (localStorage sufficient)
2. Screenshot uploads will be local files (no cloud storage)
3. Trade data is sensitive (no public features in MVP)
4. User will manually add most trades initially
5. MT4 API requires MetaQuotes license (not in MVP)

---

## 11. Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| localStorage quota exceeded | Medium | Warn user, suggest cloud upgrade |
| Data loss on clear browser data | High | Provide export backup feature later |
| MT4 API compatibility | Medium | Start with manual entry only |
| Mobile usability | Medium | Touch-friendly design guidelines |

---

## 12. Next Steps (Phase 2)

1. Set up project folder structure
2. Create base HTML templates
3. Implement localStorage API
4. Build trade form
5. Implement basic dashboard
6. Add chart rendering

---

**End of Document**
