<img width="900" height="749" alt="Screenshot 2026-04-20 at 6 31 03 PM" src="https://github.com/user-attachments/assets/0eaab86e-47df-497a-8bc3-230327366652" />
# Tech Job Hunt Tracker

A native macOS desktop app for developers actively pursuing roles in tech. Keeps your daily job search structured across four pillars — without needing a browser tab open.

Built with Electron and vanilla JS. No backend, no account, no subscription. Progress saves locally to your machine.

![Platform](https://img.shields.io/badge/platform-macOS-lightgrey?style=flat-square)
![Electron](https://img.shields.io/badge/electron-28-47848F?style=flat-square&logo=electron)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## What it does

Structures your job search week into four daily pillars:

| Pillar | Focus |
|---|---|
| 💻 **LeetCode** | Pattern-based problem solving, mock interviews, spaced repetition |
| 📋 **Applications** | Tailored apps, follow-ups, behavioral prep, STAR stories |
| 🌐 **Online presence** | LinkedIn SEO, GitHub activity, networking, content |
| ☁️ **AWS SAA** | Domain-by-domain study path toward Solutions Architect Associate |

Each day of the week has a different emphasis — Monday builds habits, Wednesday is your heaviest application push, Thursday is mock interview day, Saturday is deep work. Tasks check off and progress persists across restarts.

---

## Features

- **7-day structured plan** with distinct focus per day
- **4 pillars per day** — LeetCode, applications, online presence, AWS SAA
- **Checkable tasks** with per-block and per-day progress tracking
- **Sidebar progress bars** for every day at a glance
- **Weekly stats** — LeetCode streak, apps sent, AWS completion %, days finished
- **Tips and resource links** embedded in every block
- **Auto-selects today** on launch
- **Persistent local storage** — nothing leaves your machine
- **Dark mode** — follows your system preference
- **Native macOS feel** — traffic lights, title bar drag, inset styling

---

## Getting started

### Requirements

- [Node.js](https://nodejs.org) v18 or later (includes npm)

### Run in development

```bash
git clone https://github.com/YOUR_USERNAME/tech-job-hunt-tracker.git
cd tech-job-hunt-tracker
npm install
npm start
```

### Build a standalone .app

```bash
npm run build
```

Output: `dist/Tech Job Hunt.app`

Drag it to your `/Applications` folder. On first launch macOS will show a security warning (the app isn't code-signed). To open: **right-click → Open → Open**.

---

## Project structure

```
tech-job-hunt-tracker/
├── src/
│   ├── main.js        # Electron main process — window, storage IPC
│   ├── preload.js     # Context bridge — exposes storage API to renderer
│   └── index.html     # Full UI — all days, tasks, styles, logic
├── package.json
├── .gitignore
├── LICENSE
└── README.md
```

---

## Customizing

All content lives in the `DAYS` array at the top of `src/index.html`. Each day contains blocks, each block contains tasks, tips, and an optional resource link. Edit freely — it's plain JS objects, no build step required.

To add a new pillar, add a new block object to each day following the existing pattern:

```js
{
  id: "myblock",
  icon: "🎯",
  color: "#...",
  bg: "...",
  fgColor: "...",
  title: "My new pillar",
  meta: "30 min",
  tasks: [
    { text: "Do the thing", tag: "habit" },
  ],
  tip: "A helpful tip here.",
  link: { text: "Resource →", url: "https://..." }
}
```

---

## Data storage

Progress is saved to:

```
~/Library/Application Support/tech-job-hunt/task-state.json
```

To reset all progress, delete that file. To back up your progress, copy it anywhere.

---

## Roadmap ideas

Contributions welcome — see [Contributing](#contributing) below.

- [ ] Custom day/task editor in-app (no code required)
- [ ] Weekly review summary screen
- [ ] Export progress as markdown
- [ ] Windows and Linux support (Electron supports it — just needs testing)
- [ ] Notification reminders (e.g. "You haven't done your LeetCode today")
- [ ] Pomodoro timer per block
- [ ] Interview tracker with status pipeline (applied → phone screen → onsite → offer)

---

## Contributing

Issues and PRs are welcome. If you have a suggestion for a task, tip, or resource link that would help other job seekers, open a PR directly editing the `DAYS` array in `src/index.html`.

1. Fork the repo
2. Create a branch: `git checkout -b my-feature`
3. Make your changes
4. Open a pull request with a short description of what you changed and why

Please keep PRs focused — one feature or fix per PR makes review much easier.

---

## License

MIT — do whatever you want with it. If it helps you land a job, consider starring the repo or sharing it with someone else in the grind.
