# DESIGN.md: kashish-portfolio

A design contract for this project. Agents and humans use these tokens and rules; do not invent new values.

## Idea

This is a portfolio for a data-science student moving into AI security. The world it draws from is the terminal and the analytics dashboard: numbers that are real or clearly labeled as samples, one accent that means action, and a page that reads like a tool someone actually uses. One motif runs through the whole page: "the working data tool."

## Tokens

### Color

| Token | Value | Role |
| --- | --- | --- |
| `--color-ink` | `#0b0e14` | page background, near-black with a blue undertone |
| `--color-ink-2` | `#10151f` | raised surface |
| `--color-ink-3` | `#161d29` | elevated surface |
| `--color-ink-4` | `#1e2736` | hover surface |
| `--color-mist` | `#e8edf4` | primary text |
| `--color-mist-soft` | `#9aa6b8` | secondary text |
| `--color-mist-faint` | `#77869b` | metadata, labels |
| `--color-hair` | `rgba(148,163,184,0.14)` | borders, dividers |
| `--color-accent` | `#10c790` | the one accent: primary action, links, focus |
| `--color-accent-deep` | `#0ca87a` | accent hover |
| `--color-accent-bright` | `#6fe3c2` | accent emphasis text |
| `--color-chart-amber` | `#f2b84b` | chart series only |
| `--color-chart-rose` | `#ef6a7a` | chart series only |
| `--color-chart-blue` | `#5b8def` | chart series only |

Accent rule: the accent marks the main action, links, and focus. It appears nowhere as decoration. Chart series may use the extra hues (amber, rose, blue) only because they carry data.

### Typography

- Display/UI: Space Grotesk (self-hosted via Fontsource, 400, 500, 600). One family, no second display face.
- Data/code/labels: JetBrains Mono (self-hosted via Fontsource, 400, 500). Mono is for data, IDs, commands, and labels only, never body copy.
- Body 16 to 18px, line-height 1.5 to 1.7, 60 to 75 characters per line.
- Headlines: large, tight tracking, `text-wrap: balance` where supported.

### Spacing

- 8px scale. More space between groups than within them.
- Group with space first, borders second, cards only for things you can act on.

### Radius

- Small `0.75rem` (chips, badges), medium `1.25rem` (cards), large `1.5rem` to `2rem` (sections and feature cards). Nested corners: inner = outer minus padding.

## Rules (do not violate)

- No gradients on text, buttons, or decorative surfaces. One flat accent. The only gradient is the functional marquee edge mask and the card sheen on hover.
- No purple or indigo palette. No neon glows, no blurred orbs, no aurora blobs.
- No glassmorphism on resting cards. Opaque surfaces with hairlines. The fixed nav chrome is opaque too.
- No idle floating, bobbing, or pulsing elements. The only idle motion is the terminal typing line and the tools marquee.
- Motion answers the pointer (tilt, magnetic, cursor) or shows a real state change (reveals, counters, chart bars entering). Respect `prefers-reduced-motion`.
- No invented metrics, testimonials, or logos. Every number on the page is real, or the card says "sample" on it. The hero mockup uses the real churn model metrics and labels its chart "sample data".
- No eyebrow label above every section. Labels only where they carry a fact.
- Sentence case. No em dashes, no emoji as icons, no "Get started" buttons. Buttons name the action.
- One primary action per view.

## Signature moments

1. The hero terminal line: `$ pip install motivation` typing and cycling, with a single caret. The only idle animation above the fold.
2. Masked word reveals on section headings and clip-path image reveals on project cards.
3. The hero dashboard card: real churn model metrics (80.67% accuracy, 84.29% ROC-AUC, 62% F1) above a sample cohort chart whose bars enter once on load.
