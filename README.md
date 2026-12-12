# ⚡ WattWise

**WattWise** is a simple web service that helps university dorm students see how much electricity their room uses and build daily habits to cut it.

**Live site:** https://wattwise-flame.vercel.app

Data Literacy Foundations, 2026 Fall, Assignment 4

## Project overview

Dorm students rarely see their own electricity numbers because bills are shared or included in dorm fees. WattWise turns the devices in a room into clear numbers (kWh, cost in won, and CO₂) and then helps the student pick and track saving habits for one week.

The site is a static website. There is no backend or database. All data is saved in the user's own browser with `localStorage`.

## Main features

| Page | Feature |
|---|---|
| **Home** (`index.html`) | Service introduction, "how it works" guide, and a live snapshot card that reads saved data from the other pages |
| **Calculator** (`calculator.html`) | Add devices (preset list or custom), enter watts, hours per day and count. Shows monthly kWh, cost, CO₂, a ranked breakdown bar chart and a tip about the biggest device. Input is checked and the electricity rate can be changed. |
| **Tracker** (`tracker.html`) | Weekly checklist of saving habits (Mon to Sun). Shows progress bar, energy saved, cost saved and a level (Starter, Saver, Power Saver, Energy Hero). Users can add, delete and reset habits. |
| **Tips** (`tips.html`) | 12 tip cards with category filter and search. "Add to tracker" sends a tip to the weekly tracker. |

## Tech stack

- HTML5, CSS3 (Flexbox, Grid, media queries for mobile)
- Vanilla JavaScript (DOM, events, `localStorage`)
- Deployed on Vercel as a static site

## Folder structure

```
wattwise/
├── index.html         Home
├── calculator.html    Usage calculator
├── tracker.html       Weekly habit tracker
├── tips.html          Saving tips
├── css/
│   └── style.css      All styles
└── js/
    ├── data.js        Device list, default habits, tips, constants
    ├── common.js      localStorage helper, number format, toast, mobile menu
    ├── home.js        Home snapshot
    ├── calculator.js  Calculator logic
    ├── tracker.js     Tracker logic
    └── tips.js        Filter, search, add to tracker
```

## How to run locally

No install is needed.

**Option 1.** Download or clone the repository and open `index.html` in a web browser.

**Option 2.** Run a small local server (recommended):

```bash
git clone https://github.com/rvnvunk/wattwise.git
cd wattwise
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Deployment

The site is deployed on Vercel from this GitHub repository (Framework preset: Other, no build command, output directory is the project root).

Live URL: https://wattwise-flame.vercel.app

## Notes

- All numbers are estimates. Default rate is 150 KRW per kWh and the CO₂ factor is 0.46 kg per kWh. The rate can be changed on the Calculator page.
- Built with help from Claude (AI coding assistant). See the AI development report in the PRD PDF.
