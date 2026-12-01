# Parameter manifest: Mobile Home v01 (Figma 230:48309)

Values are read from `get_design_context` per element (design-to-code-qa Phase 1). "Token" is the FinOne variable used; "literal" means the Figma value is hard-coded because no token exists.

| Element (node) | Parameter | Figma value | Built as |
|---|---|---|---|
| Header (230:48756) | size, padding, gap | 402x80, padding 23/18, gap 42 | same, flex row |
| | logo | 145x34 | Finalytics logo (standing instruction), 145x34 |
| | Login button | border 1 `#f94d2b`, r5, pad 6/10/7, 14px bold caps | `--color-accent`, `--radius-button` |
| | search / menu | 28x28 / 32x23, gap 16 | sizes set, existing FinOne glyphs (DIFF) |
| Hero Text (230:48877) | height | 480 | 480 |
| | photo | 212.84% wide, left -83.8%, full height | same |
| | gradient | transparent at 27.529% to `#4b56a8` | `--fade-brand` (= `--color-tertiary`) |
| | text block | pad 12/16, gap 4 | same |
| | eyebrow | Source Sans Black 12, tracking 1.2, white | same |
| | title | Source Serif 48, lh 1.1, white | `--font-heading`; max-width 340 to restore Figma's 3-line wrap |
| | body | Source Sans 16, lh 1.3, tracking .08, `#ffe299` | `--color-highlight` |
| Rates (240:50325) | section | pad 16 top/bottom, `#4b56a8` | `--color-tertiary` |
| | cards | 154.6 wide, border t/b/l .8 `rgba(209,210,211,.5)`, py 6.4, gap 3.2 | same; horizontal scroll, third card peeks |
| | label | 11.2 bold caps white, icon 25.6x22.5 mask `#c1c2c3` | same (`rate-icon-mask.png`) |
| | rate numeral | Serif SemiBold 32, `#ffe299`, first part tracking -1.6 | `--font-rate`; `.trk` span via `rate.track` |
| | % / APY** | Serif Black 16 / Sans SemiBold 11.2, 29px column | same |
| | See all rates | bg `#f94d2b`, pad 8/18, r5, 18.66 bold, 156x39, section 87 | `--color-accent`, height 39 |
| Feature (235:49530) | section | `#4b56a8`, pad 40/16, gap 40, h 1050.5 | same |
| | phones | 141.3x305.5 (border 5.54) and 201.8x436.5 (border 7.914), overlap -23.063, small phone pt 69.189 | same, `phones: 'img'` option on Promo |
| | stats | 240 wide; blue card `#45bfe5` r12 p16; two cards `#dddddc` | `--color-secondary`, `--color-tint` |
| | copy | eyebrow 14 Black 1.4, title Sans 24 lh 1.1, body 16 lh 1.25, white | same |
| | badges | 117.664x40 and 135x40, gap 24 | Figma SVG exports (iOS badge composed from its 4 layers) |
| Image (240:50346) | 402x300, crop 126.74% x 113.28% at -4.24% / -6.66% | same |
| Text - Article (240:50350) | pad 24/24/40, gap 16, eyebrow `#313233`, title `#4b56a8` 24, body `#313233` 16, buttons flex 1, gap 16, pt 24 | `#313233` literal (no token); title `--color-tertiary` |
| Articles (249:50367) | pad 16 / 80, title 20 bold + 16px arrow, card 480 border `#c1c2c3`, 40px gap, panel `rgba(255,255,255,.8)` p24 gap 16, title 26 bold, gradient 21.667% to white, image 191.61% x 126.66% at -26.76% / -26.66% (stretched) | same; scroll-snap row |
| Footer (249:50475) | 375 wide centred, content x 27 to 347, y-values per element | matched (see run-log) |

## Deviations (flagged, not hidden)
- Source Sans 3 / Source Serif 4 (tokens) replace Source Sans Pro / Source Serif Pro. Sans "normal" leading is 1.4 in Source Sans 3 and 1.257 in Pro, so every `leading-normal` is written as 1.257 (eyebrows 1.2286).
- Mock-UI greys kept as literals: `#525252`, `#301f19`, `#e1e2e3`, `#313233` (Figma "Gray Dark", no token), `#c1c2c3` (Figma gray-border).
- Logos are Finalytics, not Granite (standing instruction).
- Social icons: FinOne's five icons at 31px replace Figma's raster strip plus masked X.
- Header search and menu glyphs are FinOne's, not the Figma exports.

## Figma-derived literals (added after review round 1)
Hairlines in the footer: Figma stroke `#4B56A8` at 50% opacity, built as `color-mix(var(--color-tertiary) 50%, transparent)`. Phone ring text `#000` and ring border `rgba(0,0,0,.24)` (Figma "Circle"). Corner radii 21.052 / 30.074 (phones), 56 (ring), 12 (stat cards), 4 (rate-card button). Rate-card padding 1.6/12.8 (button), 6.4/8 (rate block), button height 36.46 (6 + 7 + 23.46 leading). Footer and disclosure copy follows the org-name field (Finalytics.ai by default), as in every other template.

## All remaining px values (review round 2)
Every other px in the Mobile Home v01 CSS is a Figma value or a y-distance derived from the footer frame child positions; see `screenshots/measurements.json` key `px_literals`. Computed colours and fonts vs Figma spec: `computed_vs_figma_spec`. The stat card blue is the `--color-secondary` token (#45bfe5), verified computed rgb(69, 191, 229).

---
# Parameter manifest: Figma library headers (set 59:363)

| Element | Value | Bound to |
|---|---|---|
| Desktop frame | 1920x144, container 1440, pad 24 | literal |
| Nav / utility / button text | 18 / 14 / 14 bold caps, lh 130% / 130% / auto | text styles "Your Header/*" (font/body, body-bold) |
| Dark background, light text | #313233 | color/gray-dark |
| Dark buttons | indigo (Open an account fill: see last row) | color/tertiary |
| Light buttons | orange | color/accent |
| Button radius, padding | 6/18/7/18 (mobile login sides 10) | radius/button |
| Lines side rules | #d1d2d3 at 50% | literal |
| Light lines frame | #c1c2c3, 1px left/right/bottom | color/border |
| Logo | desktop 239 wide, mobile 145 | org/logo variant; Logo Theme ink variables |
| Mobile | 402x86, pad 18, gap 16, icons 40 | literal |
| Dark "Open an account" fill | tertiary, except Ironbridge and Harbor use accent | color/button-on-dark (Brand collection, 8 modes) |

## Library fixes 2026-11-27
| Element | Value | Bound to |
|---|---|---|
| Rate strip "See all rates" fill / label (On brand) | accent / white; Indigo & Yellow: white / tertiary | color/button-on-brand, color/button-on-brand-text |
| Phone Stats title and note | #301f19; Ironbridge: white | color/on-secondary |
| Large white text on highlight (On highlight rate numbers, Split hero titles) | white in Finalytics Design only; gray-dark elsewhere | color/on-highlight-display |
| Split App Promo waves | not clipped, topmost layer (as source 213:45086) | component and instance clipping off |
| Sample routing / NMLS (Ironbridge, Harbor, Evergreen, Summit) | Routing # 000000000 / NMLS: 000000 | org/routing-line, org/nmls-line |

## Homepage concepts (page 99:13241)
| Item | Value |
|---|---|
| Frames | A Guided 99:13488 / 99:14327 (Finalytics Design); B Rate-led 99:15158 / 99:15965 (Granite); C Offer-led 99:16764 / 99:17012 (Harbor) |
| New concept sets | Alert Bar 99:13254, Resume Bar 99:13276, Quick Actions 99:13306, Wizard Start 99:13367, Rate Lead 99:13425, Offer Tiles 99:13487 |
| Layout | desktop 1920 with 1440 content, mobile 402 |
| Tokens | fills and strokes use Brand variables; radius/button, radius/card; text styles "Concept/*" bound to brand font variables; paddings and sizes are literal |
| Reused | Your Site Header, Layout Hero (Light fade), Photo Promo, App Promo, Article Section (Boxed), Site Footer, Content Card, Button (instances, with text and photo overrides) |

## Homepage concepts, round two (brief v2026-11-29.2)
| Item | Value |
|---|---|
| New Brand mode | Meadow 111:1: tertiary #0f4034, accent #c2431c, highlight #d9f26b, secondary #a8dcc8, surface #f4f0e6, surface-alt #fbf8f1, body #1b2421, border #c9c4b6; Fraunces / DM Sans; radius button 999, card 20 |
| Frames (desktop / mobile) | A2 115:15237 / 115:15620; B2 115:15993 / 115:16371; D 115:16742 / 115:17028 |
| New sets | Goal Hero 113:15407 (5 goals x 2), Big Rate Hero 113:15536, Money Check 114:15194, Newsroom Masthead 114:15253, Newsroom Front 114:15372, Newsroom Sections 114:15449, Task Tiles |
| Prototype | goal buttons and Start over (variant change, smart animate 450ms); money check answers and Try again (350ms) |
| Layout | desktop 1920, content 1440; mobile 402; hero 880 (Goal), 940 (Big Rate) |

## Visitor homepage E (brief v2026-11-29.4)
| Item | Value |
|---|---|
| Frames | desktop 123:17471, mobile 123:17845 (Meadow) |
| New sets | Join Check 123:17027 (4 answers x 2), Services Index 123:17078, Visitor Top 123:17233, Section Overviews 123:17376, Join and Visit 123:17470 |
| Section colors (index, dots, bars) | tertiary, accent-dark, dark, highlight, secondary, tint |
| Reused | Your Site Header (Lines; desktop main button relabelled "Become a member"), Button, cleaned concept footer |
| Layout | desktop 1920 / 1440 content; mobile 402; overviews 3 x 2 of 448 |

## Local front page F (brief v2026-11-29.5)
| Item | Value |
|---|---|
| Frames | Visitor desktop 131:18369 / mobile 131:18928; Member desktop 131:18649 / mobile 131:19197 |
| Set | Concept/Local Front 131:18368 (State x Viewport), one shared layout |
| Reused | Your Site Header (Lines), Join Check (visitor), cleaned concept footer (member footer button reads Contact us); Finalytics logo pinned |
| Prototype | header Login/Log out and the bar link navigate between states (dissolve 450ms, keeps scroll) |
| Brand | Meadow; checked also Granite, Finalytics Design |

## Photo Promo heights (brief v2026-11-30.2)
| Item | Value |
|---|---|
| Set | 54:302, new property Height = Full / 720 / 600; styles Split, Fade, Fade light, Centred, Card on photo |
| Details | screenshots/photo-promo-figma/measurements.md |

## D Home v04 (brief v2026-11-30.3)
| Item | Value |
|---|---|
| Page / frame | library page Home v04, 158:1124 |
| Details | screenshots/home-v04/measurements.md |

## Home v04 mobile (Figma, 2026-11-30)
Frame 170:3353, 402 wide, 16 gutter. Slide 346x730, article card 330x460, carousel gap 12. Mobile text sizes: hero 36/40, title 26/30, title22 22/28, section head 18/22, rate number 32/36, rate label 12/15. Desktop App Promo phone art is whatever the component held at build time (angled renders); this task did not change it.
Added in fix rounds: v04/mobile/slideTitle (SemiBold 22/28) and v04/mobile/f* styles for footer, member button, rate suffix and stats line, copied from existing values.
Mobile hero: photo 370x420 on top, text card below it, rate cards below the card.

## Wave divider and full-bleed hero (Figma, 2026-12-01)
Wave Divider: desktop 1920x190, mobile 402x100; fill color/surface; lines color/highlight, color/highlight-strong, color/dark; weight 6 (mobile 4); dashes 70/28, 120/36, 48/22 (mobile 30/12, 50/14, 22/10). Hero/Full bleed: desktop 1920x860 (photo, dark text card at x120 y170, wave at y670); mobile 402x729 (photo 402x470, wave at the photo bottom, text block below).

## Layered waves (Figma, 2026-12-01)
Wave Divider: desktop 1920x280, mobile 402x120; three layers at opacity 0.55, 0.3, 1.0; tone variables surface, highlight-wash, white, dark. Pages: desktop 1920x4727 and mobile 402x4746; wave sits on the section boundary, content stops at least 30px above (desktop) or 130px gap (mobile).
