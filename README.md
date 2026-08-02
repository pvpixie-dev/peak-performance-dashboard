# Peak Performance PT — Client Dashboard

A live weekly performance dashboard for Sarah Mitchell (Peak Performance PT, Brisbane) to track her lead-gen funnel: **5-Day Kickstart Guide → Discovery Call → 12-Week Transformation sale ($3,000)**.

Built as Task 3 of the GHL onboarding deliverables — a working app, not a mockup.

## Live demo

**[View the dashboard](https://pvpixie-dev.github.io/peak-performance-dashboard/)**

## What it shows

- **Leads generated** — this week, this month, and all-time, each against a target
- **Discovery calls booked vs. target** — weekly and monthly
- **Pipeline conversion rates** at every stage (Lead → Booked → Showed → Sale)
- **Revenue closed** this month and all-time
- **Health check system** — a single green / amber / red banner plus per-metric status dots, so Sarah can tell in under 10 seconds whether anything needs her attention this week

Health status is calculated from actual vs. target performance:
- 🟢 Green — hitting or beating target
- 🟡 Amber — 70–99% of target
- 🔴 Red — below 70% of target, needs action

All data in `src/data.js` is dummy data shaped to reflect a realistic first ~13 weeks for a boutique PT studio building its funnel from scratch (per the brief: no CRM, no email list, no landing page prior to this).

## Stack

React + Vite + Tailwind CSS v4 + Recharts. No backend — static data, deployed as a static site.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Deployed to GitHub Pages via `npm run deploy` (see `package.json`).
