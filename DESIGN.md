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
- No wordmark in the header any more: the seal alone, centred, is the brand mark. (Bodoni Moda was used for a wordmark until Dec 2026; the font file stays but is not loaded.)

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
- **Header.** A sticky navy bar (88px; 72px on phones) with a red-white-red ribbon underneath. The seal sits centred, 140px (96px on phones) in a gold ring, hanging over the top of the page and flanked by gold stars; once you scroll, `site.js` adds `.is-scrolled` and it shrinks into the bar. Left: a live **term clock** (days left until the next Inauguration Day, computed in the browser, like the app's home screen). Right: red "Get the app" (hidden on phones) and a round outlined three-line menu button that opens the dropdown (four links, Donate, Get the app); Escape, a click outside or picking a link closes it. Other pages get 64px (40px on phones) of extra room above their first section for the hanging seal.
- **Not about one president.** A phone with the app's real home screen stands on the White House photo, right under the flag on the roof. `home.js` lines up the photo so the flag flies just above the phone, keeps the text clear of it, and grows the section so the phone is never cropped. On phones the photo is square on top and the phone overlaps its bottom.
- **Live demo / app tour (`#demo`, after "Three things to grade").** White section, words left, phone right but nudged toward the middle (phone under the intro on tablets and phones). A made-up sample user tours the whole app on a loop, with seven numbered steps beside it: Home → About you (Independent, 18–24, Asian, Student: the app's real options) → all three grading tabs, Poll → News → Orders (a graded card collapses and the rest slide up, like the app; the poll list scrolls) → "Post my grades to my X" → the X compose sheet with the app's real post text (their own grade count only, no national numbers) → "Shared to X" → Dash → Record (receipts scroll) → Profile → Support → back Home. Home, Dash and Support are real screenshots; the grading tabs, About you, X sheet, Record and Profile are drawn in HTML from the app's code and copy, under one shared HTML tab bar. The sample user's own record (receipts, post count) is part of the labelled sample, never shown as platform data. A white dot shows each tap; screens fade like the app. It's labelled as a sample everywhere, has a Pause button, stops when scrolled away, and doesn't auto-play for people who prefer reduced motion.
- **Hero.** A full-screen photo (everything under the header) with the headline and the one-paragraph explanation on top of it, over a navy fade. Phones get a tall photo (`hero-capitol-tall.webp`) with the words over its darker bottom. No pill or tag above the headline. Right under the photo, `.hero-bar`: a white strip with the three steps (red numbered circles), the App Store badge and "See how it works".
- **Pen marks.** `.mark.mark-circle`, `.mark-under` and `.mark-strike` wrap a word and hold an inline SVG path that draws itself in (1.1s; instant when the visitor has reduced motion turned on). `.hl` is a gold highlighter stroke behind a word.
- **No ruled paper.** Cards are plain white with a navy border. The old lined "report card" with a pink margin line was removed because it looked cheap; the A–F boxes now appear only once, in the band ("Hold your own side").
- **How it works.** Kicker "The people's report card", title "How it works". `.how-steps`: four steps side by side (two on tablets, one on phones), each a 3:4 photo with a red number badge. Step 1 is one person showing us the real Home screen; steps 2–4 show several people engaging with each other, and their phone screens never face the camera. Only one photo per page should show a person holding a phone out to the viewer.
- **Three things to grade (`.grade-band`).** Full-bleed photo like the hero (`grading-news-wide.webp`: a woman reading a real-looking news headline on her laptop, the real Executive Orders screen on her phone). The photo is shifted left (`min(12vw, 230px)`) so the laptop and phone stay clear of the words. All text sits on the right, right-aligned, over a navy fade. The three kinds keep the colour key as slanted ribbons with a matching coloured rule: blue = The news, red = Executive orders, gold = The weekly poll. On tablets and phones the photo sits above the text, which turns left-aligned.
- **Your voice, on the record (`.voice`).** Full-bleed dusk group photo at the Lincoln Memorial (`lincoln-crowd.webp`). The heading and the four white reason boxes (top rule red / blue / gold / navy) sit in the dark sky; the bottom padding keeps the crowd visible. On phones the photo moves below the boxes. This photo is illustrative: never caption it as real users or an event.
- **Every president.** `.every`: the White House at dusk, full-bleed on desktop (on top as its own picture on phones), with `.succession`: big outlined numbers 47 (gold, "being graded now"), 48, 49, 50 and a red arrow, "every one after".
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
- Young people doing civic things: friends comparing grades in front of the U.S. Capitol (hero), friends talking and reacting to each other over their phones (how-it-works steps 2–4; only step 1 shows one person holding a phone up to us), a young woman reading a news story on her laptop while grading it on her phone, students debating on campus steps (photo band), and someone speaking up at a town hall (Support page). These were generated with GPT Image 2 in Dec 2026 as illustrative stock-style photos. They show no logos, flags, campaign gear or real politicians, and they are never captioned as real 1600 Penn users.
- Any phone that shows the app must show a **real** app screen, never an invented one. The how-it-works photos were generated with green phone screens, and the real Home and Grade screenshots were placed onto them, lined up to the phone's own rectangle so they are never skewed (`comp2.py`-style: minAreaRect, extra height filled with the app's top colour). The laptop shows an illustrative news page about an executive order that appears in the app's real Orders list; the founder photo's phone shows the real splash screen.
- The only real photo is the founder, Brandon Watts, holding up the app (`founder-home.webp`; his phone shows the real Home screen, composited in). It's used on the home founder section and the About page, and its alt text names him.
- **App screenshots are never cropped.** Each phone shows in full, inside a navy frame. In a card, the title and description sit above the phone, the phone is pushed to the bottom, and every card in a row stretches to the same height. If the text gets longer, the card grows; the phone never shrinks or gets cut off.
- Every number shown is real (see the repo's CLAUDE.md). Report-card illustrations show letters only, never scores.

## Accessibility
- Text contrast is checked to at least 4.5:1, and the large display type is well above 3:1.
- There's a "Skip to content" link, and every link and button shows a visible focus ring.
- Pen marks and decorative grade boxes are hidden from screen readers (`aria-hidden`); the words they mark are plain text.
- The menu button reports whether it's open to screen readers (`aria-expanded`).
- Motion is reduced for visitors who turn it off on their device (`prefers-reduced-motion`).

## Caching
- Photos (`/assets/img/*`) are cached for 7 days and fonts for a year (`_headers`). **When a photo changes, give it a new file name**, or visitors keep seeing the old one for a week.
- Stylesheets aren't cached long, and every page links them with a version (`main.css?v=4`). Bump the number on every page when the CSS changes.
