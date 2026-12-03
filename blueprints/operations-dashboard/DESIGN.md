# Design system — Northstar Operations

## Product character
Technical, calm and decision-oriented. The interface should feel like a focused operations console: dark navy navigation, cool neutral canvas, precise blue actions and restrained semantic status colors.

## Tokens
- Sidebar: #111D32; canvas: #F4F6FA; surface: #FFFFFF; ink: #17243A; muted: #748198; border: #E6EAF1.
- Primary blue: #4778EF; success green: #168A68; warning amber: #B97816; critical red: #C34B58; secondary purple: #8A70D6.
- System sans-serif stack; compact metadata and numeric tabular alignment.

## Layout
Desktop: 238px persistent sidebar, sticky 66px top bar, 4-column KPI row, two-column dashboard grid. Tablet: narrower sidebar and reflowed cards. Mobile: off-canvas sidebar, 2-column KPI cards and single-column panels.

## Components
KPI cards, SVG trend chart, service status rows, semantic data tables, severity/status pills, activity timeline, incident detail drawer, command palette and report cards.

## Interaction and accessibility
Use explicit labels, visible focus, aria-live feedback, named navigation, non-color status labels, keyboard-operable controls and reduced-motion support. Keep table rows actionable with an accessible record detail drawer. Support dark theme using the same semantic tokens.

## Content integrity
Every record is fictional sample data. Do not invent customer impact, SLO compliance, uptime history or alert delivery. Define p95, availability, aggregation windows and time zone before connecting production data.
