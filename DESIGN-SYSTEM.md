# ACL design system
- `design-tokens.css`: canonical semantic color roles, violet ramp, typography, radius, spacing, grid, interaction durations and easing.
- `design-system.css`: canonical styles (existing ACL page compositions and shared component classes; legacy selectors intentionally retained initially to avoid unintended visual changes).
- `components.js`: shared renderer for skill cards and category icons/tags.
- `content-data.js`: data records, thumbnails, item-level links (null/absent means not yet supplied), category palettes.
- `design-system.html`: human-reviewable live catalog imports all four shared files. No separate duplicated token definitions or component styles.
- `index.html`: portal routes, compositions and interactions, referencing the canonical files.

Change contract: change the appropriate shared token/class/renderer, then QA both the portal and the catalog. Page-specific composition stays in the portal. No automatic external design-tool sync implied.

## Approved control coverage and geometry
- Canonical `--radius-rect:16px`: standalone rounded-rectangle buttons, fields, panels and cards; intentional circle icon controls use `--radius-circle`. Small decorative category icons, badge/marker geometry and text-only controls are not rectangular surfaces.
- `control-system.js` is shared by portal and catalog, marking DOM controls using `ACL_CONTROLS` (family, real selector, shape, label). It also renders the identical sort component for all three directories and provides reduced-motion-aware reordering.
- `catalog-preview.js` visits actual local portal routes and UI states in a hidden same-origin frame, retrieves real component markup, and displays it with the same shared CSS; no manually duplicated button skin. Catalog reports observed and unavailable/conditional variants rather than claiming mock coverage.
- Current coverage families: navbar and main CTA, ghost/outline/Lihat Semua, search triggers/inputs/submit/close, sort, category/search chips/filter/reset, arrow and social controls, navbar and mobile tabs/links, FAQ/scroll cue, content cards/rows, search suggestions/results and unified search. Hidden legacy sidebar controls are recorded but not represented as active components.
- Sorting: text-only labels, current lavender/600 weight, muted inactive, 150ms feedback, 300ms positional reorder on change, no rerender on same option; preserve query and category state. Reduced motion bypasses animated reorder.
- Header hero: preserve meaningful phrases “Portal Lengkap” and “untuk Belajar”, reserve height for longest rolling phrase to avoid layout/search jumps.

- Feedback scope: skill row hover/focus retains gradient and animated arrow but has no purple left inset strip. Footer social icons have no circular border; 34px click targets and existing hover/focus feedback remain.

- Brand/navigation: desktop header displays approved ACL wordmark; at the mobile-header breakpoint ≤860px use the existing standalone ACL logogram. Footer keeps the wordmark; accessible home link remains unchanged. The catalog samples both actual assets, not fabricated logos.

## Responsive layout and spacing
All content routes share `--layout-max` (1240px), `--layout-inset` (48 desktop / 32 tablet / 18 mobile), `--grid-gap` (24 / 20 / 16), `--section-gap` (96 / 72 / 56), `--stack-gap` (24 / 24 / 20) and `--heading-gap` (24 / 24 / 20). Home hero uses separate named padding for intentional art direction and scroll cue, content-led height on tablet/mobile rather than forcing full viewport. Media cards use three/two/one columns, skill list uses two/one columns; shared gutter and explicit row spacing. Carousel shadows retain padding compensated by equal negative margins. Footer wordmark shares the content rail at every width; the full-bleed gradient and desktop hero wide frame remain deliberate exceptions. Design-system catalog visualizes the actual media/skill grid, margin rail and live token spacing.

## Typography
ACL uses DM Sans, with a compact type scale: 12 caption, 14 supporting/UI, 16 body, 18 row title, 20 card title; responsive section/title/display sizes and named exceptional hero, footer wordmark, stat number, topic display and search input roles. All weight, leading and tracking derive from semantic tokens. `typography-system.js` maps actual DOM to roles; `typography-system.css` renders those same roles and catalog specimens, with computed values responsive to viewport. Hero longest-phrase compensation remains a named exception, not an extra ad hoc font size. Catalog `#typography` shows actual role mappings and CSS-computed values.

## Motion timing
Interactive feedback, transitions, entrances use only shared 150/300/600ms tokens across CSS and reordering JS. Ambient loops, pointer physics, hero dwell (2600ms), result stagger, hover intent delay and stat count-up keep their own named duration semantics; they are not interaction transition durations. Catalog #motion has clickable specimens using the actual variables and reduced-motion fallback.

### Text colours
Canonical primary/secondary/muted, white/soft, accent/highlight, on-light/on-mint, level badge text and three gradient roles use existing ACL palette. Equivalent literal text colors are consolidated while keeping state/background and gradients. Catalog #text-colors resolves exact CSS colors and calculates contrast on the actual representative solid surface tokens; gradient range applies to endpoints, not every artwork pixel.

## Checklist coverage (actual-use scope)
| Foundation / component | Authoritative source | Catalog / behavior evidence |
|---|---|---|
| Brand identity | actual logo-navbar.webp, logo-sidebar.webp, header responsive picture; favicon uses standalone logogram, images/favicon.png (64×64 transparent PNG derived from logo-sidebar.webp without cropping or distortion) | #brand-foundations; compact/mobile and desktop, current sizes & spacing; no alternative light lockup supplied |
| Colors, contrast, state | design-tokens.css text and surface roles | #text-colors, #shape-surfaces; real pairings and gradients |
| Type hierarchy & leading | typography-system.js/css, design-tokens.css | #typography, #leading-examples: short body desktop 1.60/support 1.50, mobile both 1.40; long reading 1.60, heading 1.10; protected hero 1.08/stat .95 |
| Grid/spacing | design-tokens.css, design-system.css | #layout-spacing, actual rails, column rule and section rhythm |
| Shape, surface, imagery | shared radius/border/surface/elevation, hbg/thumb crop, approved assets | #shape-surfaces, real hero/video artwork and actual sample crop; no fabricated imagery |
| Icons, control sizes & interaction states | content-data.js CATS, control-system.js, design-system.css | #controls and category icons; social icon without outline, circle chevron/close, 34px footer social target; actual labels |
| Motion | design-tokens.css, control-system.js, design-system.css | #motion actual 150/300/600ms; named ambient/dwell/stagger; reduced motion |
| Overlays, feedback, reflow | actual #srch, #dlg, .empty renderer; catalog-preview.js captures live portal | #feedback-accessibility, actual empty/detail modal and text-spacing demonstration; keyboard/touch/search QA |
| Unused / N/A | no live CMS/auth/signup, pagination, toast, loading/skeleton, radio/select or alternate theme | no invented variants; login remains clearly unavailable; legacy sidebar recorded but hidden |

### Latest mobile hero decision
Fel explicitly requested the mobile hero fill the available visible screen, overriding prior short-panel preference. At ≤700px, header ResizeObserver sets actual header height; hero uses a 100dvh minimum minus header/outer margin, can grow for larger text, and responsive larger title (44–52px) with longest-phrase width fit. Desktop hero remains unchanged.

### Responsive category rail
≤860px, actual directory category chips and equivalent search suggestion chips use native horizontally scrollable one-line flex rails, touch swipe and keyboard focus, original sizes and selection. On result re-render restore each rail scrollLeft and ensure selected chip is visible. Desktop wrap and listing card grids are unchanged. Catalog #responsive-rail uses the actual Resources group and same rail rules.

### Search focus update
Search input has no outline or box-shadow while focused; hero/listing wrapper retains its normal border, no new focus border. Dialog input uses a subtle filler background, brightened placeholder and visible caret as the focus cue. Existing idle decorative treatment remains.

- Footer social icon hover is color-only: white → existing ACL accent purple; no hover ring, filled background, or lift. Keyboard-focus indicator and accessible labels remain.

### Mobile hero and text gradient (latest owner decision supersedes prior full-screen)
Mobile ≤700px is content-led again, with enlarged 44–52px headline and longest-phrase fit maintained; remove full-screen minimum so next content appears in first view. Short/mobile uses reduced padding and section gap. Prior full-screen rule is superseded. All visible gradient text aliases the exact hero gradient (180°, #F0E8FF → #B79CFF → #8A68F0; 0/55/100%). Background/button gradients and status colours retain their own art direction.

### Easing and first-fold content
Entrance uses the existing --ease-out, rolling phrase exit --ease-in, reordering/accordion/sweep --ease-in-out. Fixed-speed icon spin uses --ease-linear. Ambient cycles and approved cursor physics remain untouched. The shared catalog shows timing/easing combinations. Mobile stats are visible immediately (no entrance opacity gate), with existing count-up preserved.

### Floating navigation rail
Desktop floating navbar shell derives from --layout-content-width (the same max layout minus two insets as section content); there is no independent 1120px cap. At standard desktop the shared content width is 1144px, while inner padding remains symmetric --navbar-inner-inset (22px plus 1px border). The mobile navbar remains full-width. Mega panel height observes its content during responsive/header width changes. The catalog #brand-foundations specimen uses actual portal markup and the same shared rail.

### Directory category rails (supersedes collapsed filters)
All directory category groups are single-line native horizontal rails on every width, with fixed Semua and scrollable options. Resources and Articles have one group; Knowledges uses permanently visible Topik and Level rows, with counts, multi-selection and reset. Desktop chevrons appear only for available scroll directions; touch swipes use the same scroll containers. Search suggestions and content grids retain their existing independent behavior.

Category rail controls reuse the existing ACL pixel chevron (IC.chev), rotated 90° left/right. Desktop controls sit outside the clipped rail, with transparent background, 44px hit area and no overlapping fade block; unavailable direction is disabled. Touch shows native horizontal scrolling without arrows.

Updated: directional pixel arrows have stable reserved edge slots only on overflowing desktop rails; hidden/inert when unavailable, left arrow at left and right arrow at right. Both Articles and Knowledges use the same two group rails. Article level is optional client metadata; all current demo articles are Belum ditentukan, with no fabricated level. A level filter combines with topic/search/sort and reset.

Subroute breadcrumb replaces former standalone eyebrow; Beranda and any real parent are actual hash route links, current page is aria-current=page, with ACL pixel-chevron separator. Home has no redundant breadcrumb; content details in modal use current route as parent, not an invented detail URL, and Login modal is excluded. Keyboard navigation moves focus to the actual destination headline. Catalog samples actual markup.

### Semantic line wrapping and CTA density
Typography uses role-based balanced short text and pretty long-reading text. ACL technical phrases and meaningful Indonesian chunks are grouped with responsive max-inline-size (can reflow when physically too wide); conjunctions are not automatically glued to following words. A measured last-line repair is attempted only for a genuine final singleton and kept only if it removes the orphan without adding a line; hero rolling typography and deliberate two-word display wraps retain original behavior. The actual FAQ intro is available in the catalog. Closing CTA has 24 independent animated light particles, down from 34; no visual/animation properties changed.

### Footer functional rail
Footer top columns and legal row share the content rail (1240px outer max minus both layout insets). Logo link is limited to the logo footprint. Lower row uses equal flexible side tracks and an independent center back-to-top control; copyright left, exact design credit right, centered stack on narrow viewports. Full-bleed gradient remains; decorative wordmark is fitted to the measured legal/content rail across all viewports, one line, positive spacing token (24 desktop / 16 mobile) rather than negative margin. Narrow home skill rows use two columns through 1180px to preserve readable copy, and featured cards at ≤360px use 82% rail width and remove duplicated inner margin without reducing font. Resources switch to a single column through 760px and narrow skill-row gaps use shared spacing tokens. These responsive changes address measured text-width constraints.

Category rail edge controls no longer reserve a blank slot. Previous appears before fixed Semua when backward travel is possible; next follows the clipped rail only when forward travel is possible. Unavailable edge controls collapse to zero width and remain hidden/inert. Semua-to-scrollable-first-chip uses the same --cluster-gap as other chips. Visible arrow transitions use the existing 150ms token, reduced motion bypasses.

Compact navbar ≤860px uses one row: original ACL logogram, Login, Mulai belajar and existing ACL pixel hamburger. Actual route links appear in accessible disclosure dropdown; hidden nav is inert and aria-hidden, Escape returns focus, route click closes disclosure and focuses route headline. Desktop unchanged; responsive hero uses actual measured header height. Catalog includes real interactive mobile viewport specimen.

Mobile footer update: decorative aria-hidden wordmark remains single-line and fits the exact measured canonical content rail, matching its left and right margins without clipping. Mobile legal row follows the approved reference: exact design credit "Web Design by Felisha Iskandar" on its own left-aligned row, copyright below aligned to the same left rail, existing Back-to-top action at lower right. Both legal texts retain the caption token and meaningful phrases. Meaningful legal phrases remain grouped. Desktop navigation/topik use equal tracks in the 240px named footer-links-span, with canonical grid gap. This aligns the navigation track to the desktop Login button start (within 1px at measured widths); no dependency on the header DOM. Desktop legal alignment unchanged. Catalog clones the complete current footer and measures its actual rail.
