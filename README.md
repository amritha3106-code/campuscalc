# CampusCalc — Indian University Tools Hub

One clean, super-fast hub with university-specific calculators for **Anna University**, **VTU**, **JNTU (JNTUH / JNTUK)**, **SRM IST**, and **VIT Vellore**.

## Features

- **SGPA / CGPA & Percentage Converter**: Supports official regulations including Anna Univ (R-2021 & R-2017), VTU (2022/2021 & 2018 schemes), JNTUH (R22 & R18), JNTUK, SRM IST, and VIT FFCS. Includes reverse `% → CGPA` conversion, full SGPA calculator, and cumulative CGPA target planner.
- **Attendance "Can I Skip?" Tracker**: Auto-configures 75% (or VTU's strict 85%) target with condonation alerts, What-If planner, and persistent multi-subject `+ Present` / `+ Absent` tracking in `localStorage`.
- **Internal & Passing Marks Calculator**: Computes exact scaled and raw external marks required to pass and reach 60%, 70%, 75%, 80%, and 90% targets. Includes JNTUH R22's strict 14/40 internal gate and VIT's CAT-1 / CAT-2 / DA weightage calculator.
- **Shareable Semester Card Studio**: Renders crisp `1080×1080` Square and `1080×1350` Story PNGs locally on HTML5 Canvas with PNG download, clipboard copy, and shareable links.
- **Dedicated University SEO Pages**: Pre-rendered guides at `/universities/anna-university`, `/vtu`, `/jntu`, `/srm`, and `/vit` with grading scale tables, regulations, attendance rules, and `FAQPage` JSON-LD schema.
- **Monetization & AdSense Ready**: Policy-safe reserved `<AdSlot />` containers, disclosed affiliate resource cards, Privacy Policy, Disclaimer, About, Sitemap, and `robots.txt`.

## Tech Stack

- **Next.js 16** (App Router, Turbopack, SSG)
- **React 19 + TypeScript**
- **Tailwind CSS v4**
- **Lucide Icons**
- **HTML5 Canvas** (client-side semester card export)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run typecheck
npm run build
npm start
```

## Academic Disclaimer

CampusCalc is an independent student utility and is not affiliated with Anna University, VTU, JNTU, SRM IST, or VIT. Always verify official conversion formulas printed on your university marks card or CMM.
