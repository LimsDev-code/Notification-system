# 🔔 Mirage Notifications

Custom notification system for FiveM with a clean black & white design.

---

## 📦 Installation

1. Place the `notif` folder in your resources directory
2. Build the UI:
```bash
cd notif/web
npm install
npm run build
Add to your server.cfg:

ensure notif
🚀 Usage
Export (client-side)

exports['notif']:Send('Title', 'Message', 'info', 5000)
Parameters:

title (string, optional) — Notification title
message (string, required) — Notification message
type (string, default 'info') — 'success' | 'error' | 'warning' | 'info'
duration (number, default 5000) — Duration in ms
Event (server → client)

TriggerClientEvent('notif:send', source, {
    title = 'Title',
    message = 'Message',
    type = 'success',
    duration = 5000,
})
🧪 Test Commands
/testnotif [type] — Send a single notification
/testallnotif — Send all 4 types in cascade
🎨 Types
Type	Icon
success	✓ Checkmark
error	✕ Cross
warning	△ Triangle
info	ⓘ Info circle
🛠 Stack
UI — React 18 + TypeScript + Vite
Styling — Inline CSS, zero dependencies
Font — Inter (Google Fonts)

Made by Lims Nikori Developpement


