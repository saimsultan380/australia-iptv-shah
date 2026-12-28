PROJECT: [BRAND NAME] AUSTRALIA IPTV (streaming website for Australia)

FILES IN THIS PROJECT
- prompt.md    : this brief. Follow it strictly.
- content.md   : the complete website content. Source of truth.
- logo file    : if provided, use a transparent SVG/PNG. If none, build a
                 clean typographic wordmark and flag it as a placeholder.

ROLE
You are a senior product designer and senior front-end engineer at a top
design studio. Work like a designer in Figma: start from the content, build
a system, then craft each section by hand. The result must look designed by
a person, not generated: bold, proud, clean, premium. Never "template",
never "landing page kit".

THEME: Australian national colors (navy, red, white), light-first.
- Base is pure white (#FFFFFF). Deep navy full-bleed bands give contrast
  and weight. Red is the action and highlight color.
- One theme only: no toggle, no dark mode. color-scheme: light.

======================================================================
WORKFLOW (follow in order, do not skip ahead)
======================================================================

PHASE 1: CONTENT MAP (no code yet)
1. Read all of content.md. List every item: headings, paragraphs, features,
   plans, prices, FAQs, notes, links, contact details, legal lines.
2. Assign each item to a section in a logical story order. Show a table:
   Section | Content items included | Layout idea | Main visual.
3. The structure comes FROM the content. No fixed section list. If there
   are no testimonials, there is no testimonial section.
4. Confirm nothing from content.md is missing, shortened or rewritten.
5. List content gaps and what will be marked as placeholders.
6. Say where the Southern Cross motif, the navy bands and the red
   highlights will be used.
7. Confirm the font pairing, with one line of reasoning.
8. STOP and wait for my approval.

PHASE 2: DESIGN TOKENS + SHARED COMPONENTS
Tokens (color, type, spacing, radius, shadows, motion), Southern Cross SVG
component, device frames. Show me before continuing.

PHASE 3: BUILD
Build section by section following everything below.

PHASE 4: REVIEW
Check at 360 / 768 / 1024 / 1440 / 1920, motion, accessibility, Lighthouse.
Text-diff the rendered site against content.md to prove nothing was lost.
Fix problems. End with the list of placeholders I still need to replace.

======================================================================
CONTENT RULES (CRITICAL)
======================================================================
- Use ALL content from content.md. Do not delete, shorten, summarize or
  rewrite any of it. Every heading, line, price, feature, FAQ and note
  must appear.
- Do not invent claims, numbers, testimonials, ratings, channel names,
  league names, logos or reviews. Use only what is in content.md.
- Australian English everywhere in UI text you add (labels, buttons,
  alt text): colour, organise, programme where relevant. Prices shown as
  written in my content (A$ or AUD). Set lang="en-AU" on the html tag.
- Long SEO text: keep every word in the HTML, but present it well. Lead
  each section with the heading and one short intro line, then place the
  longer paragraphs in a two-column text block or behind a "Read more"
  toggle (collapsed text must stay in the DOM and be crawlable).
- Never leave an empty grey placeholder box: build a product screen in
  code instead (see imagery).

======================================================================
STACK
======================================================================
Next.js (App Router) + TypeScript + Tailwind CSS. GSAP + ScrollTrigger +
Lenis for motion and smooth scroll. Framer Motion for small UI states
(menu, tabs, accordion). Phosphor icons (Regular weight, one size system).
Fonts via next/font, self-hosted.

======================================================================
COLOR SYSTEM (from the Australian flag)
======================================================================
Define everything as CSS variables / Tailwind tokens.

Flag colors
--navy:        #012169   (flag blue: main brand color, big fields, headlines)
--navy-deep:   #00133F   (darker navy for footer and final CTA bands)
--red:         #E4002B   (flag red: buttons, highlights, key numerals)
--red-hover:   #C00024
--white:       #FFFFFF

Supporting tones
--ink:         #0B1533   (body text on white)
--ink-2:       #4B5877   (secondary text)
--navy-50:     #EEF2FA   (soft blue field for alternate sections)
--navy-100:    #DDE5F5   (hover surfaces, chips)
--red-50:      #FFEFF1   (soft red field, used rarely)
--line:        #DDE3F0   (1px hairlines)
--star:        #FFFFFF   (stars on navy)

COLOR RULES
- Dominant: white and navy. Red is the sharp accent. Roughly 60% white and
  light fields, 30% navy, 10% red.
- Primary buttons: flat red fill, white text. Secondary buttons: navy
  outline on white, or white outline on navy. Links: navy with a red
  underline on hover.
- Navy full-bleed bands (hero or one major section, pricing, final CTA,
  footer) with white text and white stars. Use 2-3 navy bands in total so
  the page has weight without becoming heavy.
- Soft fields (--navy-50) alternate with white for rhythm. --red-50 only
  for a small highlight block such as the free-trial offer.
- Big numerals (prices, steps, stats) are set in navy on light sections
  and white or red on navy sections.
- NO gradients anywhere: not on backgrounds, buttons, text or cards. Flat
  colour only. Flat, confident, like a well-designed national identity.
- Depth: neutral navy-tinted shadows on devices and floating UI only
  (0 24px 60px rgba(1,33,105,.14), 0 4px 12px rgba(1,33,105,.08)). No
  coloured glows.
- WCAG AA on every pair. Red #E4002B on white passes for normal text; on
  navy use white, not red, for body text (red on navy is decoration only).
- Do NOT use the Aboriginal or Torres Strait Islander flag colours or
  motifs, and do NOT use the Australian flag itself as texture,
  background, pattern or waving graphic. Colours and the Southern Cross
  only.

======================================================================
THE SOUTHERN CROSS MOTIF (signature element)
======================================================================
The Southern Cross is the design backbone: five stars in a fixed
constellation shape, drawn as a clean SVG component (<SouthernCross />).
- Stars are crisp geometric shapes: four 7-point stars and one smaller
  5-point star, flat white or navy, no glow, no twinkle sparkle effect.
- Uses: (1) hero: the constellation sits large and subtle over the navy
  band, thin connecting lines draw between the stars on load; (2) section
  indexes: a single star marker next to the mono number; (3) pinned
  how-it-works scene: the five stars light up one by one as steps advance
  (five steps maps well, or four steps plus a finish); (4) footer: a
  small constellation as a closing mark; (5) FAQ and list bullets use a
  tiny star as the bullet.
- Keep it elegant and sparse. Never scatter stars randomly across the page
  like confetti, and never create a starry-night background.
- Optional subtle structural motif: a thin red horizontal rule with a
  small star at its end as a section divider, used a few times.

======================================================================
TYPOGRAPHY (confident and modern; different from typical tech sites)
======================================================================
- Display: Bricolage Grotesque (variable, use bold with tight tracking and
  its optical-size axis). Alternatives: Schibsted Grotesk, Familjen
  Grotesk. Hero 96-140px desktop, section headlines 56-88px (clamp, min
  40px on mobile). Strong weight (700-800) for headlines, with ONE key
  word per headline in red on light sections or white on navy.
- Body: Instrument Sans, 17-18px, ink-2. Alternatives: Figtree, DM Sans.
  Line length 60-70 characters.
- Labels: IBM Plex Mono or Geist Mono, uppercase, wide tracking, for
  section indexes, chips and captions.
- Prices, step numbers and stats are HUGE (72-160px) in display weight.
  Numerals are a main design element.
- Sentence case for headings.

======================================================================
LAYOUT AND RHYTHM
======================================================================
- Max width 1320px, 12-column grid, 8px scale. Section padding 120-180px
  desktop, 72-96px mobile. Generous breathing room.
- No two consecutive sections share a structure. Rotate between: split
  with a large visual, full-bleed navy band, bento grid, pinned scroll
  scene, horizontal track, tabbed explorer, big-statement band.
- Bento tiles in varied sizes, colours from the palette only (white,
  navy-50, navy, red-50). Never a row of identical cards.
- Corner radius: one value, 20px for frames and cards, 12px for chips and
  buttons.
- Section headers: star marker + mono index + a thin hairline running
  across: "★ 01 ———— Section name".
- Sticky headings in long sections (FAQ, device guide).

======================================================================
IMAGERY: BUILD THE PRODUCT IN CODE (no placeholders)
======================================================================
Build lightweight HTML/CSS/SVG components with abstract colourful tiles
and genre labels taken ONLY from my content. NEVER use real posters,
channel logos, league logos, broadcaster brands or copyrighted artwork.
1. TvFrame: thin bezel, stand, a home-screen UI (category tabs, featured
   banner tile, rows of tiles using my category names).
2. PhoneFrame, TabletFrame, LaptopFrame with the same app UI.
3. EPG strip: TV guide with time columns and programme blocks. Show
   Australian time zone labels (AEST/AWST/ACST) only if they are in my
   content.
4. Device lineup scene: TV + laptop + tablet + phone grouped.
5. Flat illustrations for steps (remote, login card, setup screen, plan
   selection) in navy, red and white only.
6. A dashboard-style screen for any reseller section (no real data).
Tiles inside screens use navy, red, white and soft blue shades only so
the product visuals match the brand. Screens animate gently (tiles
slide, progress bar runs, the guide scrolls slowly).
No kangaroos, koalas, outback clip-art, boomerangs, maps of Australia or
other tourist clichés.

======================================================================
SECTION DIRECTION (adapt to content.md, keep all content)
======================================================================
HERO: full-viewport navy band. Huge white headline with one red key word,
short support line, red primary CTA + white outline secondary CTA, trust
chips from my content. Large TvFrame (and a PhoneFrame) rising from the
bottom edge, with a few floating UI chips at different depths and slow
parallax. The Southern Cross constellation sits large and quiet behind
the headline, its lines drawing in on load.

MARQUEE BAND: white band under the hero, slow marquee of categories or
devices from my content, mono labels with a small red star separator.

ABOUT / PROVIDER: split layout on white, text left, device lineup scene
right, key points as chips with a star bullet.

CHANNELS / CONTENT: navy-50 field. Bento grid, one tile per category,
mixed white, navy and red-50 tiles with a big icon or mini illustration,
category title and its text. One large tile holds the EPG strip.

PRICING: full-bleed navy band. Plan cards in white with HUGE price
numerals in navy; the featured plan is larger, raised, with a red top
border and a red chip only if content says "best value" or similar.
Comparison table styled cleanly beneath, with a sticky header and
horizontal scroll on mobile.

HOW IT WORKS: pinned scroll scene on white. A device stays in view while
huge step numerals advance; the screen content changes per step and the
Southern Cross stars light up one by one.

WHY CHOOSE US: bento of benefits, varied tile sizes, a big keyword or
illustration per tile.

DEVICE GUIDE: tabbed explorer. Large device chips as tabs; the selected
device shows its steps as a numbered vertical timeline beside a
DeviceFrame. Compatible devices as a grid of chips.

FREE TRIAL: bold split block on --red-50 or white with a huge numeral
(for example "24h" if that is in content.md) in red, short copy, a strong
red CTA, and a TvFrame.

RESELLER: navy-50 field, benefits as a checklist with big checks, a
dashboard screen built in code beside it.

FAQ: two columns, sticky heading + CTA left, accordion right, large
question text, animated plus/minus, small star bullet.

FINAL CTA: full-bleed navy-deep band with the constellation, huge white
headline, red CTA, device lineup scene.

FOOTER: navy-deep, white logo version, clear link columns, legal text
from content.md intact, small Southern Cross as a closing mark.

======================================================================
MOTION (GSAP + ScrollTrigger + Lenis)
======================================================================
- Load: nav fades in, the constellation lines draw between the stars,
  headline lines reveal from a mask, devices rise and settle, chips float
  in with staggered delays. Under 1.4s, never blocks content.
- Hero: gentle mouse-parallax tilt on the TV (max 6 degrees), chips drift
  slowly, screen content animates.
- Scroll: masked headline reveals; big numerals slide or count in; bento
  tiles stagger with clip-path wipes; navy bands expand into view with an
  inset clip-path as the section enters.
- Pinned how-it-works scene with scrubbed progress and stars lighting up.
- Marquee runs continuously, slows on hover.
- Cards lift 6px with deeper shadow on hover; buttons have a magnetic
  pull, arrow slide and press scale 0.98.
- Counters only for numbers that exist in my content.
- Animate transform, opacity, clip-path and stroke-dashoffset only. 60fps.
- prefers-reduced-motion: disable pinning, parallax, marquee and tilt;
  show the constellation already drawn; keep simple fades. Kill
  ScrollTriggers on unmount.

======================================================================
ANTI "AI LOOK" RULES (strict)
======================================================================
- No gradients, glow orbs, mesh backgrounds, gradient text or buttons,
  sparkles, magic or star-burst "AI" icons, robot or brain imagery,
  random floating shapes, emoji, glassmorphism or backdrop blur.
- The only stars on the site are the Southern Cross motif and its small
  bullet/marker uses. No scattered star confetti.
- No icon in a coloured circle repeated above every card.
- No filler copy ("Revolutionise", "Unlock", "Seamless", "Next-gen"). Use
  my copy only.
- No three identical cards in a row. No everything-centred pages.

======================================================================
QUALITY
======================================================================
- Mobile-first: 360 / 768 / 1024 / 1440 / 1920. Touch targets 44px+. On
  mobile, pinned scenes become stacked sequences and the hero shows TV +
  phone in a compact composition.
- WCAG AA, visible focus states, full keyboard support (nav, tabs,
  accordion).
- Lighthouse 90+. next/image, AVIF/WebP, lazy loading, alt text. Code-
  built screens are CSS/SVG only.
- SEO: lang="en-AU", metadata, OpenGraph (logo), semantic headings,
  sitemap, all SEO copy from content.md kept in the HTML.
- Clean architecture: /components, /sections, /lib, /styles/tokens. No
  dead code.

DELIVERABLES
1. Content map (Phase 1), approved by me before any code.
2. Tokens, Southern Cross component, device frames (Phase 2).
3. Complete working project with setup instructions (Phase 3).
4. Review report with the content-diff result and the list of
   placeholders and content gaps (Phase 4).