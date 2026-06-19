# BDTS Website v3 — Design Spec
**Date:** 2026-06-18  
**Status:** Approved  

---

## Overview

BDTS v3 is a reskin of `bdts-websitev2` using the UI/UX from `https://joyful-bdts-redo.lovable.app/`. All routes, API endpoints, i18n, and business logic are preserved. Only the visual design layer and the home page section structure change.

**Source project:** `/Users/fred/Documents/VibeCoding/claudecode/bdts-websitev2`  
**Target project:** `/Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3`  
**Approach:** Copy v2 in full, then apply design changes on top.

---

## Architecture

### What stays unchanged
- Next.js 16 + React 19 + TypeScript + Tailwind v4
- All `src/app/[locale]/...` routes (~100 pages)
- All API routes: `/api/appointment`, `/api/contact`, `/api/declaration`, `/api/document-chat`, `/api/quote`
- i18n via `next-intl` (FR/EN/NL) — all messages files untouched
- Data files: `documents.json`, `documents-meta.json`, `news/articles.ts`
- Config: `next.config.ts`, `railway.toml`, `nixpacks.toml`, `.env.local.example`, `tsconfig.json`
- Dependencies: no additions or removals

### What changes
1. `src/app/globals.css` — refined spacing/radius tokens
2. `src/components/ui/` — Button, Card, SectionWrapper restyled
3. `src/components/layout/Header.tsx` — visual restyle, AnnouncementBar removed
4. `src/components/layout/Footer.tsx` — simplified 3-column layout
5. `src/components/sections/home/` — all 5 existing files replaced with 4 new components
6. `src/app/[locale]/page.tsx` — updated imports for new home sections

---

## Design System

### Colors
No changes to brand tokens — they already match the Lovable palette:
- `gold`: #D4A843
- `navy`: #1B2B5C  
- `navy-dark`: #111B3A  
- `off-white`: #F8F5EE  
- `border`: #E2DDD6

### Typography
Same fonts: **Montserrat** (headings), **Inter** (body).  
Refinements:
- Hero heading: `text-5xl md:text-6xl lg:text-7xl` (more editorial)
- Section headings: increased line-height for premium feel
- Body: unchanged

### Spacing & Radius
- Section padding: `py-24` (up from `py-16`)
- Card border radius: `rounded-2xl` (up from `rounded-lg`)
- Card padding: `p-8` (up from `p-6`)

### Buttons & CTAs
- **Primary:** amber pill (`bg-amber-400 text-navy font-bold rounded-full`) — unchanged
- **Secondary:** text + arrow `→` (removes outlined button variant for secondary actions)
- **Outlined:** kept only for Zone Client in header

---

## Home Page Sections

The home page `src/app/[locale]/page.tsx` renders four sections in order:

### 1. `Hero`
- Full-width image: hôtel de maître bruxellois (existing asset)
- Eyebrow: "Établi à Laeken depuis 1994"
- Heading (large, editorial): *"La protection de votre patrimoine, pensée comme une œuvre."*
- Subtitle: broker description copy
- CTA 1: **Démarrer l'audit** → `#contact`
- CTA 2: **Nos expertises** → `#expertise` (text + arrow style)

### 2. `ServicePillars`
- Horizontal scrollable row of 6 pill/card items
- Each links to existing v2 sub-page:
  - Mobilité → `/[locale]/particuliers/mobilite`
  - Épargne → `/[locale]/particuliers/epargner`
  - Protection → `/[locale]/particuliers/famille`
  - Bâtiment → `/[locale]/particuliers/habitation`
  - Voyage → `/[locale]/particuliers/famille/voyage`
  - Entreprise → `/[locale]/professionnels/entreprise`
- Section id: `expertise`

### 3. `CampaignCards`
- 4-card grid (2×2 on desktop, 1 column mobile)
- Card structure: label (badge) + heading + short copy + `→` CTA link
- Cards:
  1. **Campagne Été** — "Sérénité en déplacement" → voyage pack
  2. **AG Invest+** — "Réveillez votre épargne" → épargne page
  3. **Modulis** — "Regrouper vos assurances pros" → entreprise page
  4. **Patrimoine** — "Assurer le futur de vos proches" → appointment page

### 4. `NewsSection`
- Section heading: "Dépêches & Analyses" + "Tout lire →" link to `/[locale]/news`
- Renders the 3 most recent articles from existing `src/components/sections/news/articles.ts`
- Article card: date + heading + excerpt + "Lire la suite →"
- Section id: `actualites`

---

## Header

All v2 dropdown logic, language switcher, Zone Client dropdown, and mobile menu are preserved. Visual changes only:

- `AnnouncementBar` component removed (not imported, not rendered)
- Nav links: increased gap (`gap-8`), gold underline on hover via `border-b-2 border-gold`
- "Zone Client" button: clean outlined pill (border-navy, no fill)
- Primary CTA pill: unchanged (amber)
- Fixed top positioning unchanged

---

## Footer

Simplified from 5-column to 3-column layout:

| Column | Content |
|--------|---------|
| **BDTS** (2 cols wide) | Logo, tagline, "AG Insurance Partner" note |
| **Contact** | Address, hours, phone, email |
| **Liens** | About, Process, Documents, News, Jobs, Portail client, LinkedIn |

Bottom bar (unchanged from v2):
- Legal links: Protection du client, Confidentialité, CGU, Cookies, Durabilité
- Copyright + FSMA note

Background: `navy-dark`, gold on headings, white/70 on body links.

---

## Out of Scope

- No changes to any page other than the home page sections
- No changes to API routes or server logic
- No new dependencies
- No changes to i18n messages (copy stays identical)
- No changes to image assets
