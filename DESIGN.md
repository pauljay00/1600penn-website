# 1600 PENN — Design system (website)

**Direction: "The red-pen report card."** The site looks like a report card being graded. It has cream paper, navy ink, a red grading pen and a gold highlighter. Huge condensed caps headlines, hand-drawn red pen marks (a circle around "Every day.", a strike through "Gallup", underlines), ruled notebook-paper cards with A–F boxes, and photos that look like prints taped to the page. It's youthful and civic, it doesn't copy any reference site, and it is never red-vs-blue partisan.

Tokens are in `assets/tokens.css` and the styles in `assets/main.css`. Pages use the token names, never raw values.

## Why this direction
The product is a report card for the President, so the site borrows the props of grading: paper, red pen, letter boxes, a margin line. That gives 1600 Penn a look of its own instead of a generic campaign site. An earlier draft was modeled on When We All Vote (Dec 2026); the owner asked for something original, and this replaced it.

## Color
| Token | Value | Role |
|---|---|---|
| `--c-cream` | #fbf7ec | The paper. Default background, header |
| `--c-paper-2` | #f3ecd9 | Second paper tone for alternating sections |
| `--c-navy-950` | #0a192f | The ink. Text, borders, the dark Gallup section, footer |
| `--c-navy-700` | #0b3a6b | Logo navy. Links |
| `--c-red` | #d91e36 | **The red pen.** Pen marks, labels, "Get the app", the Support band. White text on it is 5.0:1 |
| `--c-gold` | #ffc93c | **The highlighter.** Tape on photos, Donate, the suggested amount, highlight words on navy. Navy text on it (11.5:1) |
| `--c-blue` / `--c-orange` | #2563eb / #e17a00 | App colors, used only as the colored top edge of app-screen cards |
| `--c-rule` / `--c-margin` | #cfdcec / #f2a7b1 | Notebook rules and the pink margin line on report-card paper |
| `--c-muted` | #4f5b6b | Secondary text on cream |
| `--c-on-dark-muted` | #a9b8cc | Secondary text on navy |
| `--c-line` | #e6dfcc | Dividers on cream |

Rules:
- Red is the pen: marks, labels, one call to action, and one red section per page. It's never used for errors.
- Gold is the highlighter: Donate, the suggested amount and the tape. Never white text on gold or orange.
- No decorative gradients. The only one is the photo fade behind text in the full-bleed band.

## Typography
- **Barlow Condensed 800** (self-hosted) for every headline, number, grade letter and card title, always in caps. The red "scrawl" text (`.scrawl`, e.g. "Now you do.") is the same font, rotated -6°.
- **Public Sans** (variable, self-hosted) for body text, labels and buttons.
- **Playfair Display** (self-hosted) for the "1600 PENN" wordmark in the header only.

| Token | Size | Use |
|---|---|---|
| `--fs-mega` | 64–168px, line height .86 | Home hero only |
| `--fs-h1` | 48–104px, line height .9 | Section and page titles |
| `--fs-h2` | 36–64px | Secondary titles |
| `--fs-h3` | 26–34px | Card titles |
| `--fs-lead` | 19–22px | Intro paragraphs |
| `--fs-body` | 18px, line height 1.6 | Body |
| `--fs-small` | 15px | Captions, legal |
| `--fs-label` | 14px, 800 weight, caps, .12em tracking | Red labels above headlines |

## Spacing & shape
- Spacing uses an 8px scale (`--sp-1`…`--sp-10`).
- Sections are 72–140px tall (`--section-y`). Content width is 1320px, and text columns are 720px.
- Buttons and amounts are pills (`--r-pill`). Cards use a 6px radius; paper is nearly square.
- Photos are "prints": a white 10px border, a paper shadow (`--shadow-paper`), a strip of gold tape, and a slight tilt (`.tilt-l` / `.tilt-r`).
- App screenshots use a 26px radius with a navy frame.

## Components (in `main.css`)
- **Header.** A solid cream bar with a navy bottom rule, sticky. The seal at 68px plus the wordmark: "1600" in Playfair Display over a tracked "— PENN —", mirroring the seal's own lettering (`--font-brand`, used only here). Links: How it works, Why it matters, FAQ, About the founder; then a gold **Donate** pill (goes straight to the amounts on the Support page, `#give`) and a red **Get the app** pill. Below 980px it collapses into a Menu button.
- **Hero.** A full-width photo with the headline floating on the left over a navy fade. On phones the photo sits on top and the headline goes underneath on navy, so text never covers faces.
- **Pen marks.** `.mark.mark-circle`, `.mark-under` and `.mark-strike` wrap a word and hold an inline SVG path that draws itself in (1.1s; instant when the visitor has reduced motion turned on). `.hl` is a gold highlighter stroke behind a word.
- **Report card.** `.card`: white ruled paper with a pink margin line. `.card-row` holds a title, one line of text and `.boxes` (A–F). A circled box is `.x`. `.slip` is the small tilted card pinned on the hero photo. These are illustrations, never real results.
- **How-it-works steps.** `.how-steps`: four numbered steps with red-pen circles joined by a dashed line; `.kinds` lists the three things you grade.
- **Every-president cards.** `.term`: report-card strips for President No. 47, 48, 49, showing the app is for every president.
- **Reasons.** `.reasons`: four white cards on why it's worth a minute a day.
- **FAQ.** `.faq`: native `<details>` questions that open and close with a red plus sign. Works with the keyboard and without JavaScript.
- **Ledger.** `.ledger`: big numbers with a label and one line of copy, on navy (the Gallup 88 / 1,000 / 0 facts).
- **App screens.** `.screens` / `.screen`: cream cards with a navy border and a colored top edge, a number, title and copy above a full phone. They swipe sideways on phones and tablets, and sit in a 3×2 grid on wide screens.
- **Photo band.** `.band`: a full-bleed photo with the headline and copy at the bottom over a navy fade. On phones, the photo sits above the text instead of behind it.
- **Grade chips.** `.chips`: A–F boxes; one is circled in red. Never colored by party.
- **Amount pills.** `.amounts`: Stripe tiers as navy pills. The suggested amount is gold with a red "Suggested" tag.
- **Inner pages.** `.page-hero` (cream, navy rule below; `.split-hero` adds a taped print), `.story` (founder letter), `.doc` (legal pages), `.pay` (Venmo/Cash App/Zelle cards).
- **Footer.** Navy. Giant slogan, two columns of links, then the logo and the not-a-501(c)(3) disclaimer.

## Imagery
- Young people doing civic things: friends comparing grades in front of the U.S. Capitol (hero), a young woman grading on her phone at her desk (how it works), students debating on campus steps (photo band), and someone speaking up at a town hall (Support page). These were generated with GPT Image 2 in Dec 2026 as illustrative stock-style photos. They show no logos, flags, campaign gear or real politicians, and they are never captioned as real 1600 Penn users.
- Any phone that shows the app must show a **real** app screen, never an invented one. The how-it-works photo was generated with a green screen and the real Grade screenshot was placed onto it; the founder photo's phone shows the real splash screen.
- The only real photo is the founder, Brandon Watts, holding up the app (`supporter.webp`). It's used on the home founder section and the About page, and its alt text names him.
- **App screenshots are never cropped.** Each phone shows in full, inside a navy frame. In a card, the title and description sit above the phone, the phone is pushed to the bottom, and every card in a row stretches to the same height. If the text gets longer, the card grows; the phone never shrinks or gets cut off.
- Every number shown is real (see the repo's CLAUDE.md). Report-card illustrations show letters only, never scores.

## Accessibility
- Text contrast is checked to at least 4.5:1, and the large display type is well above 3:1.
- There's a "Skip to content" link, and every link and button shows a visible focus ring.
- Pen marks and decorative grade boxes are hidden from screen readers (`aria-hidden`); the words they mark are plain text.
- The menu button reports whether it's open to screen readers (`aria-expanded`).
- Motion is reduced for visitors who turn it off on their device (`prefers-reduced-motion`).
