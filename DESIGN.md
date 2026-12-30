# Design

Prompt injection is hidden text, so the page is about seeing through things. A glass lens moves over the headline and shows the attacker's version underneath. Everything else is frosted glass over a slow thermal image.

## Parts

- **Thermal field** (`Field.jsx`): a small WebGL shader. Warm near the pointer, hot behind the headline and the sign-off, cooler behind reading matter. It holds still for reduced motion and on touch devices. A CSS gradient stands in without WebGL.
- **Lens** (`Hero.jsx`): drifts until the visitor takes over. The hidden words live in CSS, not in the page, so no screen reader, search engine or AI takes them for content.
- **Console** (`public/console/`): exported from ragscan, which has its own plain test-report look. Practice runs keep their label wherever a number shows.
- **Held-out squares** (`Heldout.jsx`): one square per real test, worked out in the browser by the same guards that were benchmarked.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `--night` | `#060a1f` | page, and text on light fills |
| `--text` | `#f5f7ff` | text |
| `--dim` | `#c9d2f0` | secondary text, on glass only |
| `--ember` | `#ff6a2b` | mistakes and unverified numbers |
| `--amber` | `#ffc27a` | main button, matched evidence, hover |

## Type

- Redaction for display. Its pixel cuts (35, 70, 100) mean corrupted or unverified: the hidden text, "Allowed", and 99.79%.
- Archivo for reading. JetBrains Mono only for attack text.

## Rules

- Small text sits on glass, never straight on the hot parts of the field.
- Every number has its count, test set and baseline, or says why not.
- Content is never hidden waiting for JavaScript or scroll.
- No sample data or stock figures. Screens are real captures.

This look belongs to the portfolio alone. Each page in `public/demos/` has its own colors, type and layout, taken from its subject: a phone bill, a page of newsprint, a marked-up handbook.
