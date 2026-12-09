# Design file — jovanie-portfolio

Source of truth for how the site looks. Check changes against this before pushing.

## Identity
Cream, forest green, mango. Editorial: serif display, plain sans body, ruled lists instead of boxed cards.

## Tokens (styles.css :root)
- Cream `#f6f1e7` · Ink `#17201b` · Forest `#1c4636` · Mango `#f0a31b` (text-safe `#8a5400`)
- Dark theme: `#0f1a15` ground, `#8fd1ae` accent

## Type (self-hosted in assets/fonts, no Google request)
- Display: Fraunces (variable, roman + italic), headings, one weight, no italic or colour accent inside a heading
- Body/UI: Manrope (variable)

## Rules
- No eyebrow labels above headings, no ALL-CAPS labels, no middle-dot strings. Sentence case everywhere.
- No lift or scale on hover. Hover changes colour or underline only.
- No gradients on text, borders or backgrounds. No purple, ever.
- No decorative motion: no aurora, orbs, particles, cubes, tilt, marquees, scroll fade-ins. Allowed: hover/focus states, the lanyard badge, gallery swap, process line.
- Icons are inline SVG from the sprite in index.html (`#i-…`). No emoji or unicode glyphs as icons.
- Services, skills and terms are ruled rows. Never a repeated row of equal cards.
- Only real photos and real screenshots (assets/). No stock, no mockups.
- No prices or amounts anywhere. No testimonials, client logos or stats unless real.
- One specific headline; no "digital solutions" phrasing.

## References (sites Jovanie likes)
None supplied yet. Add 3 to 5 URLs with one line each on what to borrow (layout, type, spacing).

## Process
Run `python3 scripts/screenshot.py` before every push and look at desktop, mobile and dark.
