# AZURA International Airport

A large, fictional international airport website: five terminals, a live-style flight board, parking reservations, an 80-store directory, lounges, transport, accessibility, security and customs guidance, an interactive map, a newsroom and careers.

**Live:** https://azura-henna.vercel.app
**Repo:** https://github.com/rosie-builds/azura-airport

> AZURA is a fictional airport built as a design and engineering concept. No real airport, airline schedule, price or booking. Every name, route, figure and job listing here is illustrative.

![Home page](docs/screenshots/01-home.jpg)

## What is in it

| Area | Route | What it does |
| --- | --- | --- |
| Home | `/` | Animated hero, next departures from the live board, quick actions, terminals, shops, lounges, news |
| Flight status | `/flights` | Departures / arrivals tabs, search by flight number or city, airline filter, terminal chips, expandable rows with gate, belt and timings. Refreshes every minute |
| Terminals | `/terminals` and `/terminals/t1…t5` | Five terminal pages with gates, airlines, facilities, levels, walking times and transport links |
| Parking | `/parking` | Real booking flow: terminal, dates, four products, live price calculation, reservation reference saved on the device, cancellable |
| Shops & dining | `/shops` and `/shops/:id` | 28 stores across 12 categories, search, terminal filter, store pages with location and opening hours |
| Lounges | `/lounges` | Five lounges with access rules, amenities and a day-pass reservation with a reference |
| Transport | `/transport` | Rail timetable, fare estimator, taxi ranks, ride-hail zones, buses, car hire, hotel shuttles |
| Accessibility | `/accessibility` | Assistance request form, accessible facilities, door-to-seat journey, assistance desks |
| Security & customs | `/security` | Screening steps, prohibited items, liquids and electronics, customs channels, allowances |
| Map | `/map` | Interactive SVG airport map: 13 clickable zones with facts, rail line and people mover |
| Newsroom | `/newsroom` and `/newsroom/:slug` | Six articles with categories and article pages |
| Careers | `/careers` | Ten roles, department filters, expandable job details and an application form |
| Plan | `/plan` | Airline-to-terminal finder, three checklists, onward links |
| Help | `/help` | Ten FAQs plus guest contact details |

## Features

- **English default, full Arabic RTL** with El Messiri for Arabic, persisted in `localStorage`, `dir="rtl"` applied to the document.
- **Light and dark themes** with a persisted toggle; both are designed, not inverted.
- **Motion from the first paint**: hero image zoom, staggered headline, animated board rows, scroll reveals via `IntersectionObserver`, marquee notice ticker. All motion respects `prefers-reduced-motion`.
- **Generated imagery only** — every photograph on the site was AI-generated for this project; no stock photography.
- **No dead links**: every navigation item, footer link, card and call to action resolves to a real route, including the 404 page.
- Rounded cards, generous spacing, 1440 / 768 / 390 layouts verified in Chrome.

## Tech

- React 18 + Vite 5, React Router 6
- Hand-written CSS design system (tokens, light/dark, RTL) — no UI framework
- Data-driven pages: flights, terminals, shops, lounges, transport, news, careers, map zones live in `src/data`
- Deployed on Vercel with an SPA rewrite in `vercel.json`

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the build
```

## Screenshots

| Flight board | Shops & dining |
| --- | --- |
| ![Flight board](docs/screenshots/02-flight-board.jpg) | ![Shops](docs/screenshots/03-shops-dining.jpg) |

| Map | Parking |
| --- | --- |
| ![Map](docs/screenshots/04-map.jpg) | ![Parking](docs/screenshots/05-parking.jpg) |

| Terminal page | Arabic RTL |
| --- | --- |
| ![Terminal](docs/screenshots/06-terminal.jpg) | ![Arabic](docs/screenshots/07-arabic-rtl.jpg) |

| Dark mode | Mobile |
| --- | --- |
| ![Dark mode](docs/screenshots/08-dark-mode.jpg) | ![Mobile](docs/screenshots/09-mobile.jpg) |

## Structure

```
src/
  components/    Layout (header, nav, ticker, footer), UI primitives, icons
  data/          flights, terminals, shops, lounges, transport, news, careers, faq, map zones
  pages/         one file per route
  i18n.jsx       language provider and the full EN/AR string dictionary
  theme.jsx      persisted light/dark provider
  styles.css     design system
```
