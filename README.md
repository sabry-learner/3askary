# Army Service Tracker 🪖

A simple React app I built to track my remaining military service days, shifts, and leave periods.

## What it does

- Live countdown until the end of service (months, days, hours, minutes)
- Shows how many duty shifts and leave periods I have left
- Tells me if I'm currently on duty or on leave
- Motivational message in Arabic based on remaining time
- I can edit the duty/leave cycle days and important dates
- Timeline of all upcoming periods
- Settings are saved in localStorage
- Arabic RTL interface with a military theme
- Works on mobile

## Default settings

| Setting              | Value      |
| -------------------- | ---------- |
| Service start        | 2026-12-01 |
| Service end          | 2027-12-01 |
| Return from leave    | 2026-12-31 |
| Duty days per cycle  | 14         |
| Leave days per cycle | 7          |

## How to run

```bash
cd army-service-tracker
npm install
npm run dev
```

Then open the link in the terminal (usually http://localhost:5173).

## Project structure

```
src/
├── components/       # UI components
│   ├── Header.jsx
│   ├── StatusBanner.jsx
│   ├── Motivation.jsx
│   ├── Countdown.jsx
│   ├── StatsCards.jsx
│   ├── SettingsPanel.jsx
│   └── Timeline.jsx
├── hooks/            # Custom hooks
│   ├── useCountdown.js
│   └── useSchedule.js
├── utils/            # Date and schedule logic
│   ├── dateHelpers.js
│   └── scheduleCalculator.js
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## Tech stack

- React 19
- Vite 6
- Plain CSS (no UI libraries)
- localStorage for saving settings
