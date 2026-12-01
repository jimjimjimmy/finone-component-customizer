# Brief - FinOne block library, Stage 1

Task: rebuild the FinOne Credit Union component library so it matches the engineer's live build (finone.finalytics.ai/blocks) 1:1, while making every block brand-agnostic and themeable. No theme picker, no new layouts.

Scope: tokenize the engineer's CSS (`tokens.css`, default "Granite Credit Union" preset); rebuild every ACF block as a component with props; render a kitchen sink page in the engineer's order.

Acceptance: every block matches the engineer's DOM and renders at the same size and style at 1440 / 768 / 390 px. Calculator has Initial Deposit, APY %, Term Length pills and a live compound-interest result.

---

# Task brief: Mobile Home v01 (Figma 230:48309)

- Version: brief v2026-11-21.1. PM: Jimmy (set scope in chat: "Build this page exactly like the figma file. Make sure you follow the process.").
- Source: Figma file ErpVutS7Rhj1B9ajQq8MTy, node 230:48309 "Mobile Home v01", 402px wide frame (status bar 54px excluded from the page; page height 4878.2px).
- Scope: new customizer template "Mobile Home v01" (`mobile01`) composed of existing FinOne blocks, restyled by rules scoped under `#page.m01` in `variants.css` (viewports below 768px). Layout 02, 03, 08 and the kitchen sink untouched. Inspector editing kept for every string, image and button.
- Copy and imagery: Figma copy (Granite placeholders, "Sed ut perspiciatis", rates 28.05 / 11.05 / 0.05) and Figma image exports, copied locally to `assets/m01/`. Logos stay Finalytics (standing instruction). Placeholder copy is Figma's own; nothing invented.
- Acceptance checks (all measured in the rendered page at 402px unless stated):
  1. Section tops and heights match Figma: header 80, hero 480, rates 235.7, feature 1050.5, image + article 634, articles 678, footer 1720, page 4878.2 (tolerance 1px).
  2. No horizontal overflow at 402, and the layout still holds at 390 and 767.
  3. Typography, spacing and colours per element equal the get_design_context values (see parameter-manifest.md).
  4. Footer element positions match the Figma y-values (within 1px).
  5. `verify.html` still 60/60; Layout 02, Layout 03 and Granite computed styles unchanged from HEAD.
  6. Every visible string, image and button on the new blocks is editable in the inspector.
  7. Independent reviewer compares rendered screenshots with the Figma screenshots and answers E7 and E8.
- Shared task budget: 1 build session, up to 3 review/fix rounds, learning notes included. Cap reached means stop and ask.
- Out of scope: desktop layout for this template (it shows Layout 02 above 768px), Figma writes, publishing.

---

# Task brief: Figma library headers (retroactive design gate)

- Version: brief v2026-11-26.1. PM: Jimmy ("Yes, build headers"; then "Everything should go through the process. Can it do a quick review?").
- Source: Figma ErpVutS7Rhj1B9ajQq8MTy (read only): desktop 213:45057 Dark, 275:57100 Lines, 213:45710 Light lines (1920x144); mobile 230:48756 (402x86, light only).
- Built in: library UzQaZ0J7eOauqwG6sF8PSt, page "Your Headers" 59:126: set 59:363 (Style x Viewport), Header Button set 59:134, logo variant 58:542, "Logo Theme" collection. Pixel-parity: yes, for the four designed frames.
- Ships: Figma components only, no HTML. Dark and Light lines mobile have no source design (derived). Open menus and search/login panels are out of scope.
- Acceptance: (1) designed frames match in position, type and colour (about 1px); (2) 8 brand modes show no overflow or collisions and the logo stays legible; (3) exposed boolean options are linked; (4) existing footer unaffected apart from the Finalytics Design logo.
- Budget: one review round plus one fix round. Cap reached means stop and ask.
- Note: the gate is run after the build, not before it. The builder skipped it in the first report.

---

# Task brief: Figma library, earlier batches (retroactive design gate)

- Version: brief v2026-11-26.2. PM: Jimmy ("Everything should go through the process"; then "Yes, review them").
- Artifact: library UzQaZ0J7eOauqwG6sF8PSt, all pages except Your Headers (reviewed separately) and Brand Preview.
- Two sources. A, from the PM's designs (ErpVutS7Rhj1B9ajQq8MTy, section 327:96508, read only): pages App Promo, Articles, Hero and Rates, Photo Promos. Pixel-parity: yes. B, from the website rebuild (kitchen-sink.html, a 1:1 rebuild of finone.finalytics.ai/blocks): pages Hero, Promo, Rates, Cards, Header and Footer, Feature Blocks, Content Blocks. Parity with the rendered site at 1440 (1450+ for wide header and footer) and mobile.
- Acceptance: (1) matches its source in layout, type, colour and assets; (2) 8 brand modes: no overflow or collisions, text legible, buttons distinct from their background; (3) editable options are connected; (4) differences from the source are listed, not silent.
- Out of scope (not built): open menus, search and login panels, alert bar, popup, tab inner content, mobile versions of Content Blocks. The footer from the PM's designs (PM: not needed).
- Pre-approved limitation: Mobile Site Header contents moved up at the PM's request, so it differs from the site.
- Budget: one review round, report only. Fixes need the PM's yes.

---

# Task brief: three homepage concepts (design exploration)

- Version: brief v2026-11-29.1. PM: Jimmy ("Yes, mock them up", answering "mock up three homepage directions on a new page in your library").
- Where: library UzQaZ0J7eOauqwG6sF8PSt, new page "Homepage Concepts". Existing components are used as instances and not edited. New pieces are concept components on that page only.
- Directions: A Guided (a question-first start, resume-application bar, next steps). B Rate-led (alert bar, rates up front, quick actions, product rows). C Offer-led (one main message, offer tiles, stories). Each desktop 1920 (1440 content) and mobile 402. Concepts, not pixel-parity work.
- References: research notes in this session: finalyticsdemo.com Journey Wizards; alliantcreditunion.org (rate headline, quick actions); frontwavecu.com (alert notices, offer tiles). Ideas only; no copied copy, art or marks.
- Content: neutral sample copy. No new rates, amounts, testimonials, badges or institution names; new pieces use visible placeholders such as [rate] and [amount]. Reused components keep their existing source placeholder content. Photos are the library's existing watermarked stock images, placeholders only.
- Acceptance: (1) three clearly different structures, each desktop and mobile; (2) new pieces bound to brand variables and still legible, without overflow or collisions, when switched to Granite, Harbor and Finalytics Design; (3) no new invented figures or claims; (4) new pieces and known limits are labelled on the page.
- Budget: one build, one review round, one fix round.
- Known open library issues carried in (not fixed here): see the earlier-batch gate in run-log.md.

---

# Task brief: homepage concepts, second iteration

- Version: brief v2026-11-29.2. PM: Jimmy ("iterate on them based on your own feedback. Let's try a different color scheme. If there are ways to add to the customer delight, bring it!" and a newspaper-style layout, "just the layout", where the homepage leads people places through content).
- Where: library UzQaZ0J7eOauqwG6sF8PSt, page Homepage Concepts 99:13241. New versions sit beside the current A, B and C, which stay unchanged. Existing library components are not edited. One new Brand mode "Meadow" is added; existing modes are not changed.
- A2 Guided: full-width photo hero about 800-880px, question over a calm area, goal buttons overlapping the bottom, and a clickable prototype state per goal that changes photo and headline.
- B2 Rate-led: a very large rate as the main visual with a photo bleeding off the edge, waves, and the rate table as a strip overlapping the hero bottom.
- D Newsroom: homepage as a front page that navigates through content (lead story, secondary stories, section fronts, rate ticker, a small money quiz). Borrow structure only, no newspaper's marks, type or copy.
- Delight: a few purposeful touches; anything that does not work in the prototype must be labelled static.
- Content: neutral sample copy; no new rates, amounts, testimonials, badges or institution names. Large sample rate shows as 0.00% and is labelled a sample; other values bracketed. Footer and app sections reuse the cleaned concept versions. Photos are existing watermarked stock placeholders; no suitable car photo exists, so say so.
- Acceptance: (1) in A2 and B2 the hero is clearly the visual anchor, and D is clearly a different structure; (2) desktop 1920 and mobile 402, no overflow or collisions, text legible over photos (4.5:1 body, 3:1 large), in Meadow and in Granite and Finalytics Design; (3) goal buttons work in the prototype; (4) traceable content, limits labelled; (5) mobile tap targets in new pieces at least 44px.
- Budget: one build, one review round, one fix round.

---

# Task brief: visitor homepage, "overview of overviews"

- Version: brief v2026-11-29.4. PM: Jimmy ("That's really good, please keep that... another version is needed for potential customers or non-logged in user... more about the services this credit union provides. for the newspaper design, it's more like usa today. overview of overviews.").
- Keep: A, B, C, A2, B2 and D stay unchanged.
- Build: E "Visitor Overview" on page 99:13241, Meadow, desktop 1920 (1440 content) and mobile 402. For a prospective member who is not logged in. No personalization (no greeting, saved application or "for you").
- Structure (idea from color-coded newspaper sections, no marks, type or copy): a color-coded services index; a top overview (lead, what we offer, rates snapshot, who can join); a grid of service section overviews, each with a colored section label, a lead, a few items and a link to that section; why join; how to join; common questions; branches. Every section on the index has a matching overview.
- Delight: a tappable "Can I join?" check with a result per answer (prototype); the rest static and labelled.
- Content: neutral sample copy. No rates, amounts, eligibility rules, insurance claims, badges, testimonials or institution names; use [bracketed] placeholders. Existing watermarked photos only. Footer reuses the cleaned concept footer.
- Acceptance: (1) reads as a services overview for a visitor, with each section leading deeper, and clearly differs from D; (2) no overflow or collisions in Meadow, Granite and Finalytics Design, including every state of the join check inside the page; (3) the join check is connected (clicking is for the PM to try); (4) traceable content, limits labelled; (5) new mobile tap targets at least 44px.
- Budget: one build, one review round, one fix round.
- Reference note: usatoday.com refused automated access; structure is from published descriptions of its color-coded sections and general knowledge.

---

# Task brief: local front page, visitor and member (customization demo)

- Version: brief v2026-11-29.5. PM: Jimmy ("the new version of the 'newspaper' concept is about customization... not logged in, it shows general LA news. but when i log in, it geolocates, knows where i live. shows local temp and news"; "Yes pls. it'll help their customer to know what happens").
- Keep: all earlier versions unchanged.
- Build: F on page 99:13241, one newspaper layout in two states, Visitor (Los Angeles) and Member (sample neighborhood Silver Lake), desktop 1920 and mobile 402, Meadow, Finalytics logo and name. Same sections in the same order in both states; only content changes.
- Changes after login: location line and temperature, lead and briefing, money strip, side column, around-you block (weather, events, branch), order of service sections.
- Transparency: each state says why it shows that place, with Change; Member also offers Turn off. Visitor location is by connection; member by home address.
- Log in (and Log out) switches states in Present mode (connected; PM to click). Everything else static.
- Content: all temperatures, headlines, events, distances and states are samples and labelled as such; no invented rates or amounts (bracketed), no real businesses, people or branch names; headlines are generic. Existing watermarked photos only.
- Acceptance: (1) a viewer can tell at a glance what changes after login, with the layout recognisably the same; (2) no overflow or collisions in Meadow, Granite and Finalytics Design; (3) Log in and Log out are connected; (4) samples and location basis labelled; (5) new mobile tap targets at least 44px.
- Budget: one build, one review round, one fix round.

---

# Task brief: Photo Promo block (720 / 600), then D Home v04 template

- Version: brief v2026-11-30.1. PM: Jimmy ("For the photo promos, just build 720 and 600... Have the text in the bottom half so it won't cover all of the images, if possible. After this, you can build them together.").
- Source (read only): Photo Promo set UzQaZ0J7eOauqwG6sF8PSt 54:302; Hero/Marquee 143:21150 (look for the centred style); D Home v04 ErpVutS7Rhj1B9ajQq8MTy 375:30730 (1920x4021).
- Part 1: block `photoPromo`: styles centred, split, fade, fade light, card on photo; heights 720 and 600 only (minimums, text can grow); photo side; focal point; desktop and mobile. Overlay styles keep the text block in the bottom half. Split text sits beside the photo, so it covers nothing and stays vertically centred. Pixel-parity: no (new heights have no frame); type, colour, button and width values follow the Figma set.
- Mobile: split, fade, fade light follow the Figma 402px frames (photo 380, 280 at the 600 size; the 280 is derived). Centred and card have no mobile frame: derived and labelled.
- Part 2: builder template "D Home v04" at 1920. Pixel-parity: yes at 1920 (section tops and heights, key positions, type, colour). Its carousel keeps its designed 672px. No mobile or tablet frame: responsive behaviour is derived.
- Copy and imagery: Figma copy; Figma image exports copied locally (watermarked stock, placeholders only). Logos stay Finalytics.
- Acceptance: (1) both heights render at 720 / 600 on desktop with the overlay text block starting at or below half height for the sample copy; (2) no horizontal overflow at 1920, 1440, 1100, 768, 390; text legible over photos; (3) strings, images and buttons editable in the builder, height / style / side selectable; (4) v04 section tops and heights within 2px of Figma at 1920, differences listed; (5) verify.html 60/60 and Layout 08, 08 v3, mobile01 unaffected.
- Shipped artifacts: customizer.html, verify.html (kitchen-sink.html is the untouched baseline and out of scope).
- Gates: define and design have no engineer assertions; the design is the PM's Figma. Build gate with a separate reviewer; release (publish to GitHub Pages) waits for Jimmy.
- Budget: one build session; up to 2 review/fix rounds per part. Cap reached means stop and ask.
- Out of scope: Figma writes, push/publish, other templates, the uncommitted changes already in this folder.
- AMENDMENT v2026-11-30.2. PM: Jimmy ("I wanted you to work on these in Figma"). The deliverable moves from code to the FinOne Block Library (UzQaZ0J7eOauqwG6sF8PSt). This message is the PM's yes for Figma writes to that file; the PM's design file ErpVutS7Rhj1B9ajQq8MTy stays read only. The code started under .1 is stopped, uncommitted and unpushed.
- Figma scope, part 1: Photo Promo set 54:302 gains 720 and 600 heights (desktop and mobile) for Split, Fade, Fade light, plus Centred and Card on photo styles. Existing 880/904 variants and their instances stay unchanged. Overlay styles keep copy in the bottom half. Colour, type and radius stay bound to Brand variables.
- Figma scope, part 2: D Home v04 pieces as new variants or components in the library, and the assembled page. Existing variants are not edited.
- Acceptance: heights exact; overlay copy at or below half height on desktop with the sample copy; no clipped or overlapping text in 3 brand modes; existing variants unchanged (position, size, child count compared before and after); derived parts labelled.
- Budget: one build, up to 2 review/fix rounds per part.

---

# Task brief: D Home v04 in the library (part 2)

- Version: brief v2026-11-30.3. PM: Jimmy ("Yes, check then v04"; earlier "After this, you can build them together").
- Source (read only): ErpVutS7Rhj1B9ajQq8MTy 375:30730 "D Home v04", 1920x4021. Desktop only.
- Where: library UzQaZ0J7eOauqwG6sF8PSt. New styles on existing sets or new components, a new Brand mode for the v04 theme, and one assembled 1920 page. Existing variants and modes are not edited.
- Pieces: header on grey without lines; hero with floating dark card and three separate rounded rate cards; app promo in a contained dark card with phones rising above it; photo carousel (Card on photo look at the design's 672px, arrows and dots); article section with dark-panel cards, small uppercase heading and carousel; white footer; pagination.
- Theme: Poppins headings, Source Sans body, orange #F94D2B, pale yellow titles on near-black, light grey page, corners 40 and 24, buttons 5.
- Pixel-parity: yes at 1920: page height and section tops and heights within 2px, key positions, type and colour. Differences listed.
- Mobile: none designed; not built in this round.
- Copy and imagery: the design's own copy and photos, as placeholders (stock watermarks; licences unconfirmed).
- Acceptance: (1) parity as above; (2) existing library variants unchanged; (3) new pieces use Brand variables for colour and fonts, any literal listed; (4) no clipped or overlapping text in the v04 mode; (5) photos in new pieces can be swapped (corner radius on frames, not baked into images).
- Budget: one build, up to 2 review/fix rounds. At the cap stop and ask.
- Carried open from part 1: PP-11, PP-12 (low), PP-13 (card fill literal black, awaiting PM decision).
- Clarification 2026-11-30: footer stays a page frame, per the earlier PM decision in v2026-11-26.2.

## Task: Home v04 mobile (Figma library), v2026-11-30.4
Source: desktop frame 158:1124, page "Home v04". Deliverable: a 402 wide "D Home v04 / Mobile" frame in the same file, built from mobile versions of the v04 components. Figma only.
Copy source: the desktop frame, unchanged.
Acceptance:
1. Same sections, order and copy as desktop.
2. Reusable parts are components with a Viewport=Mobile variant; desktop variants and the desktop frame look unchanged.
3. Colours keep the desktop variable bindings and brand mode; text uses v04 text styles (mobile sizes where needed).
4. 402 wide, 16px side gutter. Only carousel peeks run off the edge. No clipped, overlapping or sub-12px text (legal and store badge art excepted).
5. Faces are not covered by text cards; text sits in the lower half of photos.
6. Buttons and arrows are at least 32px tall.
Budget: up to 2 review/fix rounds, then stop and ask.
Clarification, 2026-11-30 (set by the lead as PM, user not asked): in acceptance 2, "reusable parts" means the v04 components and header whose layout differs by size. Pagination is shared unchanged, the footer stays a page frame, and the articles heading and "All Articles" link are loose layers on both sizes.

## Task: Wave divider and full-bleed hero (Figma library), v2026-12-01.1
Inspiration: a public site whose hero photo ends in a curved edge with three dashed lines. We draw our own artwork and copy none of theirs. Figma only, in the FinOne Block Library, page "Home v04".
Deliverable: component set "Wave Divider" (Viewport=Desktop 1920 wide, Mobile 402 wide) and component set "Hero/Full bleed" (Viewport=Desktop, Mobile) that uses it, plus a preview frame of each size on the page background.
Acceptance:
1. The wave fill is bound to color/surface and the three dashed lines to brand colour variables, so a brand mode switch recolours them (check Home v04 and Granite).
2. The wave scales to the full width and ends flush on both sides; nothing clipped; no seam where it meets the next section.
3. Photo subject (face, phone) stays visible above the wave; hero text never overlaps the wave.
4. Text uses v04 text styles (mobile styles on mobile); desktop 1920 and mobile 402 wide; buttons at least 32px high.
5. Existing components and the desktop and mobile Home v04 frames are unchanged.
Budget: up to 2 review/fix rounds, then stop and ask.

## Task: Layered waves between sections (Figma library), v2026-12-01.2
Source: the user's reference image (three overlapping yellow wave layers, translucent over the photo bottom). Follow the style, draw our own shapes. Figma only, page "Home v04".
Deliverable: (1) restyle the Wave Divider as layered translucent filled waves, with a Tone property (Surface, Cream, White, Dark = the colour of the section below) next to Viewport; (2) update Hero/Full bleed to use it; (3) new pages "D Home v04 / Waves" (1920) and "D Home v04 / Waves Mobile" (402) where a wave changes the section colour at each break: hero photo, surface, cream, surface, white footer.
Acceptance:
1. Wave layers use brand variables (tone colour) with layer opacity; a brand mode switch recolours them; no dashed lines.
2. The wave is transparent above the curves and its solid layer matches the next section exactly; no seam or hairline; flush at both edges.
3. Section content stays clear of the wave (no text, faces or card edges under it); same copy and order as the existing Home v04 pages.
4. Desktop 1920 and mobile 402 wide; mobile keeps a 16px gutter; text uses v04 styles.
5. The existing Home v04 desktop and mobile frames, and existing component sets other than the Wave Divider, are unchanged.
Budget: up to 2 review/fix rounds, then stop and ask.
