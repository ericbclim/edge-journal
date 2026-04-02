# EdgeJournal - Forex Trading Journal

A personal forex trading journal web application for tracking trades and analyzing performance.

## 🚀 Features

- ✅ **Dashboard** - View key metrics (win rate, P&L, profit factor, etc.)
- ✅ **Trade Log** - Browse and filter all your trades
- ✅ **Analytics** - Performance charts and breakdowns
- ✅ **Journal** - Review trade notes and insights
- ✅ **Screenshot Upload** - Attach screenshots to trades (2MB per image)
- ✅ **Dark/Light Theme** - Toggle between themes
- ✅ **Import/Export** - Backup and restore your data
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **100% Client-Side** - No data leaves your browser

## 📊 Metrics Tracked

- Win Rate
- Profit Factor
- Expectancy
- Max Drawdown
- Average Risk:Reward
- Session Performance (London, New York, Asian, etc.)
- Setup Performance
- Daily Equity Curve

## 🛠️ Tech Stack

- Vanilla HTML/CSS/JavaScript
- Chart.js for data visualization
- localStorage for data persistence
- No backend required

## 📁 File Structure

```
Trading Journal App/
├── index.html          # Main application (all-in-one file)
├── README.md           # This file
├── PDD.md              # Product Design Document
├── IMPLEMENTATION_SUMMARY.md  # Implementation notes
└── (assets/ folder for screenshots - future)
```

## 🚀 Getting Started

1. **Download** the `index.html` file
2. **Open** it in any modern web browser (Chrome, Firefox, Edge, Safari)
3. **Start tracking** your trades immediately!

No installation or server required - just double-click the HTML file.

## 💾 Data Storage

- All data is stored locally in your browser's **localStorage**
- Export your data as JSON/CSV for backup
- No account required, no login needed

## 📤 Data Export

- **CSV Export** - Download trades as CSV for Excel/spreadsheet analysis
- **JSON Export** - Full backup of all trades and settings (including screenshots)

## 🔄 Backup & Restore

1. Go to **Settings** → **Export All Data**
2. Download the backup file
3. To restore, use the **Import** page and upload the backup file

## 📱 Mobile Support

The app is fully responsive and works on mobile devices. For best experience:
- Use latest version of Chrome, Safari, or Firefox
- Enable storage permissions if prompted

## 🌙 Theme Toggle

Click the theme toggle in the sidebar to switch between:
- **Dark Mode** - Default, trading platform style
- **Light Mode** - For daytime use

## 📝 Trade Data Fields

Each trade includes:
- Currency Pair (EURUSD, GBPUSD, etc.)
- Direction (Long/Short)
- Entry/Exit Price
- Stop Loss / Take Profit
- Lot Size
- P&L (USD)
- Commission
- Session (auto-detected or manual override)
- Setup Type (Breakout, Trend Follow, etc.)
- Emotion (Calm, FOMO, Revenge, etc.)
- Notes
- Rating (1-5 stars)

## 📊 Analytics

- **Equity Curve** - Cumulative P&L over time
- **Daily P&L** - Last 14 days performance
- **Session Breakdown** - Performance by trading session
- **Setup Performance** - Which setups work best
- **Emotion Analysis** - Performance by emotional state

## 📷 Screenshot Upload

- Click **+ Add Trade** or **Edit** any trade
- Scroll to the **Screenshot** field in the modal
- Upload any image (PNG, JPG, GIF, etc.) up to 2MB
- View all your screenshots in the **Journal** page
- Click × on any thumbnail to remove a screenshot

## 🔒 Privacy

- **100% Local** - Your data never leaves your browser
- **No Tracking** - No analytics or telemetry
- **No Accounts** - No login required

## ✅ Completed

- Phase 1: Core trading journal (dashboard, trade log, analytics, journal, settings)
- Phase 2: Screenshot upload functionality

## 🚧 Future Plans (Phase 3)

- PDF report generation
- Enhanced CSV import from MT4/cTrader brokers
- Mobile PWA install support
- Trade tagging system
- Strategy comparison tools
- Cloud sync option (optional backend)

## 📄 License

This project is provided as-is for personal use.

## 💬 Support

For issues or questions, please check:
- [PDD.md](./PDD.md) - Product Design Document
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Implementation notes

---

**Built with ❤️ for traders**
