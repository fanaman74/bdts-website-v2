# BDTS Website v3 — Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reskin bdts-websitev2 with the Lovable UI/UX — replacing the video-hero home page with a premium editorial layout (image hero → service pillars → campaign cards → news) while keeping every route, API, and i18n key intact.

**Architecture:** Copy v2 in full into v3, then surgically replace the design layer: globals.css tokens, UI primitives (Button, Card), layout components (Header, Footer), and the four home sections. All ~100 sub-pages inherit the new design system automatically with zero per-page changes.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, next-intl (FR/EN/NL), framer-motion, lucide-react, resend

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create from rsync | All of `src/`, configs | Bootstrapped from bdts-websitev2 |
| Modify | `src/app/globals.css` | Add `--radius-card` token |
| Modify | `src/app/[locale]/layout.tsx` | Fix main padding after AnnouncementBar removal |
| Delete | `src/components/layout/AnnouncementBar.tsx` | Not in Lovable design |
| Modify | `src/components/layout/Header.tsx` | Remove AnnouncementBar, restyle nav links |
| Modify | `src/components/layout/Footer.tsx` | Simplify to 3-column layout |
| Modify | `src/components/ui/Button.tsx` | Add `arrow` variant |
| Modify | `src/components/ui/Card.tsx` | rounded-2xl, p-8 |
| Replace | `src/components/sections/home/Hero.tsx` | Static image editorial hero |
| Create | `src/components/sections/home/ServicePillars.tsx` | 6 icon-pill cards |
| Create | `src/components/sections/home/CampaignCards.tsx` | 4-card featured grid |
| Create | `src/components/sections/home/NewsSection.tsx` | 3 latest articles |
| Delete | `src/components/sections/home/ThreePaths.tsx` | Replaced by ServicePillars |
| Delete | `src/components/sections/home/WhyBDTS.tsx` | Replaced by CampaignCards |
| Delete | `src/components/sections/home/HomeCTA.tsx` | Rolled into CampaignCards |
| Delete | `src/components/sections/home/Testimonials.tsx` | Replaced by NewsSection |
| Modify | `src/app/[locale]/page.tsx` | Wire new home sections |

---

## Task 1: Bootstrap v3 from v2

**Files:**
- Create: everything under `/Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3/`

- [ ] **Step 1: Copy v2 into v3 (preserving existing docs folder)**

```bash
rsync -av \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='.git' \
  --exclude='tsconfig.tsbuildinfo' \
  --exclude='docs/' \
  /Users/fred/Documents/VibeCoding/claudecode/bdts-websitev2/ \
  /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3/
```

Expected: files copied, `docs/` folder untouched.

- [ ] **Step 2: Install dependencies**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm install
```

Expected: `node_modules` created, no errors.

- [ ] **Step 3: Verify dev build compiles**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

Expected: `✓ Compiled successfully` or similar — no TypeScript errors.

- [ ] **Step 4: Initialize git and commit baseline**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git init && git add -A && git commit -m "chore: bootstrap v3 from bdts-websitev2"
```

---

## Task 2: Remove AnnouncementBar and fix layout padding

**Files:**
- Delete: `src/components/layout/AnnouncementBar.tsx`
- Modify: `src/components/layout/Header.tsx`
- Modify: `src/app/[locale]/layout.tsx`

The header is `h-16` (64px) on mobile and `sm:h-20` (80px) on desktop. The old announcement bar added ~35px. The `main` element must be updated to use the reduced offset.

- [ ] **Step 1: Delete AnnouncementBar**

```bash
rm /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3/src/components/layout/AnnouncementBar.tsx
```

- [ ] **Step 2: Remove AnnouncementBar from Header.tsx**

In `src/components/layout/Header.tsx`, remove the import and the wrapping `<div className="fixed top-0 left-0 right-0 z-50">` / `<AnnouncementBar />` structure.

The header's outer wrapper becomes the fixed element directly. Replace the entire return with:

```tsx
return (
  <>
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled
        ? "bg-white/95 backdrop-blur-md border-b border-border shadow-sm"
        : "bg-white/90 backdrop-blur-sm"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href={`/${locale}`} className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="BDTS Logo"
              width={48}
              height={48}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            />
            <span className="font-[family-name:var(--font-heading)] font-bold text-xl text-navy hidden sm:block">
              BDTS
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Particulier Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown("particulier")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="text-sm font-medium text-dark-gray hover:text-gold transition-colors flex items-center gap-1.5 pb-0.5 border-b-2 border-transparent hover:border-gold">
                {t("particulier")}
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-white border border-border rounded-xl shadow-lg py-2 min-w-48">
                  {particulierItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block px-4 py-2 text-sm transition-colors hover:bg-off-white hover:text-gold",
                        pathname.includes(item.href.split("/").slice(2).join("/"))
                          ? "text-gold font-semibold bg-off-white"
                          : "text-dark-gray"
                      )}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Professionnel Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown("professionnel")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="text-sm font-medium text-dark-gray hover:text-gold transition-colors flex items-center gap-1.5 pb-0.5 border-b-2 border-transparent hover:border-gold">
                {t("professionnel")}
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-white border border-border rounded-xl shadow-lg py-2 min-w-48">
                  {professionnelItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block px-4 py-2 text-sm transition-colors hover:bg-off-white hover:text-gold",
                        pathname.includes(item.href.split("/").slice(2).join("/"))
                          ? "text-gold font-semibold bg-off-white"
                          : "text-dark-gray"
                      )}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Other links */}
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-dark-gray hover:text-gold transition-colors pb-0.5 border-b-2 border-transparent hover:border-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: lang switcher + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-1 border border-border rounded-md overflow-hidden">
              {locales.map((l) => (
                <button
                  key={l.code}
                  onClick={() => switchLocale(l.code)}
                  className={cn(
                    "px-2.5 py-1 text-xs font-semibold transition-colors",
                    locale === l.code
                      ? "bg-amber-400 text-navy font-bold"
                      : "text-mid-gray hover:text-navy hover:bg-off-white"
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
            {/* Zone Client */}
            <div ref={zoneClientRef} className="relative">
              <button
                onClick={() => setZoneClientOpen(!zoneClientOpen)}
                className="flex items-center gap-1.5 px-4 py-2 border border-navy/30 text-navy font-semibold text-sm rounded-full hover:border-navy hover:bg-navy hover:text-white transition-all"
              >
                <LogIn size={15} />
                Zone Client
                <ChevronDown size={14} className={cn("transition-transform", zoneClientOpen && "rotate-180")} />
              </button>
              {zoneClientOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white border border-border rounded-xl shadow-lg py-2 min-w-52 z-50">
                  <p className="px-4 py-1.5 text-xs font-bold text-mid-gray uppercase tracking-wider border-b border-border mb-1">Espaces clients</p>
                  {zoneClientLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setZoneClientOpen(false)}
                      className="block px-4 py-2 text-sm text-dark-gray hover:bg-off-white hover:text-navy transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              href={`/${locale}/appointment`}
              className="px-5 py-2 bg-amber-400 text-navy font-bold text-sm rounded-full hover:bg-amber-500 transition-colors"
            >
              {t("cta")}
            </a>
          </div>

          {/* Mobile: lang + hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              {locales.map((l) => (
                <button
                  key={l.code}
                  onClick={() => switchLocale(l.code)}
                  className={cn(
                    "px-1.5 py-0.5 text-xs font-semibold rounded transition-colors",
                    locale === l.code ? "bg-amber-400 text-navy font-bold" : "text-mid-gray"
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-navy hover:text-gold transition-colors p-1"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>

    {/* Mobile menu */}
    <div className={cn(
      "lg:hidden fixed inset-0 top-16 sm:top-20 bg-white z-40 transition-all duration-300 overflow-y-auto",
      mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
    )}>
      <nav className="flex flex-col px-6 py-8 gap-2">
        {/* Mobile Particulier Dropdown */}
        <div>
          <button
            onClick={() => setOpenDropdown(openDropdown === "mobile-particulier" ? null : "mobile-particulier")}
            className="w-full text-left text-lg font-medium text-navy hover:text-gold py-3 border-b border-border transition-colors flex items-center justify-between"
          >
            {t("particulier")}
            <ChevronDown size={20} className={cn("transition-transform", openDropdown === "mobile-particulier" && "rotate-180")} />
          </button>
          <div className={cn("overflow-hidden transition-all", openDropdown === "mobile-particulier" ? "max-h-96" : "max-h-0")}>
            {particulierItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}
                className="block pl-8 pr-6 py-2 text-base text-dark-gray hover:text-gold hover:bg-off-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Professionnel Dropdown */}
        <div>
          <button
            onClick={() => setOpenDropdown(openDropdown === "mobile-professionnel" ? null : "mobile-professionnel")}
            className="w-full text-left text-lg font-medium text-navy hover:text-gold py-3 border-b border-border transition-colors flex items-center justify-between"
          >
            {t("professionnel")}
            <ChevronDown size={20} className={cn("transition-transform", openDropdown === "mobile-professionnel" && "rotate-180")} />
          </button>
          <div className={cn("overflow-hidden transition-all", openDropdown === "mobile-professionnel" ? "max-h-96" : "max-h-0")}>
            {professionnelItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}
                className="block pl-8 pr-6 py-2 text-base text-dark-gray hover:text-gold hover:bg-off-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-navy hover:text-gold py-3 border-b border-border transition-colors"
          >
            {link.label}
          </a>
        ))}

        {/* Mobile Zone Client */}
        <div>
          <button
            onClick={() => setOpenDropdown(openDropdown === "mobile-zone-client" ? null : "mobile-zone-client")}
            className="w-full text-left text-lg font-medium text-navy hover:text-gold py-3 border-b border-border transition-colors flex items-center justify-between"
          >
            <span className="flex items-center gap-2"><LogIn size={18} />Zone Client</span>
            <ChevronDown size={20} className={cn("transition-transform", openDropdown === "mobile-zone-client" && "rotate-180")} />
          </button>
          <div className={cn("overflow-hidden transition-all", openDropdown === "mobile-zone-client" ? "max-h-96" : "max-h-0")}>
            {zoneClientLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}
                className="block pl-8 pr-6 py-2 text-base text-dark-gray hover:text-gold hover:bg-off-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <a
          href={`/${locale}/appointment`}
          onClick={() => setMobileOpen(false)}
          className="mt-6 py-4 bg-amber-400 text-navy font-bold text-center rounded-full hover:bg-amber-500 transition-colors"
        >
          {t("cta")}
        </a>
        <a
          href="tel:024631925"
          className="flex items-center justify-center gap-2 mt-3 py-3 border border-navy text-navy font-semibold rounded-md"
        >
          <Phone size={16} />
          02 463 19 25
        </a>
      </nav>
    </div>
  </>
);
```

Also remove the `Phone` import if it's unused in desktop — check the imports at the top of Header.tsx and keep only what's used. The `Phone` icon IS used in the mobile CTA link, so keep it.

- [ ] **Step 3: Fix main padding in layout.tsx**

In `src/app/[locale]/layout.tsx`, change:

```tsx
<main className="flex-1 pt-[99px] sm:pt-[115px]">{children}</main>
```

to:

```tsx
<main className="flex-1 pt-16 sm:pt-20">{children}</main>
```

- [ ] **Step 4: Verify build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

Expected: no errors about AnnouncementBar or missing imports.

- [ ] **Step 5: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add src/components/layout/Header.tsx src/app/[locale]/layout.tsx && git commit -m "feat: remove AnnouncementBar, restyle nav links with gold underline"
```

---

## Task 3: Update Card and Button UI primitives

**Files:**
- Modify: `src/components/ui/Card.tsx`
- Modify: `src/components/ui/Button.tsx`

- [ ] **Step 1: Replace Card.tsx**

```tsx
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  className?: string;
  children: ReactNode;
  hover?: boolean;
}

export function Card({ className, children, hover = false }: CardProps) {
  return (
    <div className={cn(
      "bg-white rounded-2xl border border-border p-8",
      hover && "transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
      className
    )}>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Replace Button.tsx**

The `secondary` variant becomes a text+arrow link style. The `outline` variant is kept for Zone Client. A new `arrow` variant is added for inline CTAs.

```tsx
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "arrow";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function Button({ variant = "primary", size = "md", href, className, children, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";
  const variants = {
    primary: "bg-amber-400 text-navy-dark hover:bg-amber-500 rounded-full shadow-sm",
    secondary: "bg-navy text-white hover:bg-navy-light rounded-full shadow-sm",
    outline: "border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white rounded-full",
    ghost: "text-navy hover:text-gold hover:bg-gold-pale rounded-md",
    arrow: "text-navy-dark hover:text-gold gap-1.5",
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(
    base,
    variants[variant],
    variant !== "arrow" && sizes[size],
    variant === "arrow" && "text-sm",
    className
  );

  if (href) {
    return <a href={href} className={classes}>{children}</a>;
  }
  return <button className={classes} {...props}>{children}</button>;
}
```

- [ ] **Step 3: Verify build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

Expected: no TypeScript errors.

- [ ] **Step 4: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add src/components/ui/Card.tsx src/components/ui/Button.tsx && git commit -m "feat: restyle Card (rounded-2xl, p-8) and Button (arrow variant, rounded-full)"
```

---

## Task 4: Restyle Footer to 3-column layout

**Files:**
- Modify: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Replace Footer.tsx**

```tsx
"use client";

import { useTranslations, useLocale } from "next-intl";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const liens = [
    { label: tNav("about"), href: `/${locale}/about` },
    { label: "Process", href: `/${locale}/process` },
    { label: tNav("documents"), href: `/${locale}/documents` },
    { label: tNav("news"), href: `/${locale}/news` },
    { label: tNav("jobs"), href: `/${locale}/jobs` },
    { label: tNav("client_portal"), href: `/${locale}/client-portal` },
  ];

  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/images/logo.png" alt="BDTS" width={44} height={44} className="w-11 h-11 object-contain" />
              <span className="font-[family-name:var(--font-heading)] font-bold text-2xl text-gold">BDTS</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">{t("tagline")}</p>
            <p className="text-white/40 text-xs">AG Insurance Partner</p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gold mb-5 text-sm uppercase tracking-widest">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin size={15} className="mt-0.5 text-gold flex-shrink-0" />
                {t("address")}
              </li>
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <Clock size={15} className="mt-0.5 text-gold flex-shrink-0" />
                {t("hours")}
              </li>
              <li>
                <a href="tel:024631925" className="flex items-center gap-2 text-white/60 hover:text-gold text-sm transition-colors">
                  <Phone size={15} className="text-gold" />
                  02 463 19 25
                </a>
              </li>
              <li>
                <a href="mailto:info@bdts.be" className="flex items-center gap-2 text-white/60 hover:text-gold text-sm transition-colors">
                  <Mail size={15} className="text-gold" />
                  info@bdts.be
                </a>
              </li>
            </ul>
          </div>

          {/* Liens */}
          <div>
            <h3 className="font-semibold text-gold mb-5 text-sm uppercase tracking-widest">Liens</h3>
            <ul className="space-y-2">
              {liens.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/60 hover:text-gold text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
            {[
              { label: "Protection du client", href: `/${locale}/protection-du-client` },
              { label: "Confidentialité", href: `/${locale}/politique-de-confidentialite` },
              { label: "Conditions d'utilisation", href: `/${locale}/conditions-generales-dutilisation` },
              { label: "Cookies", href: `/${locale}/politique-en-matiere-de-cookies` },
              { label: "Durabilité", href: `/${locale}/politique-en-matiere-de-durabilite` },
            ].map((link) => (
              <a key={link.href} href={link.href} className="text-white/40 hover:text-white/70 text-xs transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">© {new Date().getFullYear()} BDTS — BDT Sironval. {t("rights")}.</p>
            <p className="text-white/30 text-xs">Laeken, Brussels | FSMA regulated</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

- [ ] **Step 3: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add src/components/layout/Footer.tsx && git commit -m "feat: simplify footer to 3-column Lovable layout"
```

---

## Task 5: Replace Hero component

**Files:**
- Modify: `src/components/sections/home/Hero.tsx`

The existing hero uses a video background. The Lovable design uses a static image of a Brussels hôtel de maître with golden-hour light and a left-to-right gradient overlay. `images.pexels.com` is already in `next.config.ts` remotePatterns.

- [ ] **Step 1: Replace Hero.tsx**

```tsx
"use client";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Façade d'un hôtel de maître bruxellois en lumière dorée"
        fill
        priority
        className="object-cover"
      />
      {/* Gradient overlay — stronger on left where text lives */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy-dark/65 to-navy-dark/20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-gold text-[10px] font-bold tracking-[0.2em] uppercase">
              {t("eyebrow")}
            </span>
            <span className="block w-8 h-px bg-gold" />
          </div>

          <h1 className="font-[family-name:var(--font-heading)] font-black text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-6">
            {t("headline")}
          </h1>

          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
            {t("subheading")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <motion.a
              href={`/${locale}/appointment`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-400 text-navy-dark font-bold text-sm rounded-full hover:bg-amber-500 transition-colors"
            >
              {t("cta_primary")} →
            </motion.a>
            <motion.a
              href="#expertise"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white font-semibold text-sm transition-all"
            >
              {t("cta_secondary")} →
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

- [ ] **Step 3: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add src/components/sections/home/Hero.tsx && git commit -m "feat: replace video hero with static image editorial hero"
```

---

## Task 6: Create ServicePillars component

**Files:**
- Create: `src/components/sections/home/ServicePillars.tsx`

This replaces `ThreePaths`. Six icon-pill cards in a horizontal scrollable strip linking to existing v2 routes.

- [ ] **Step 1: Create ServicePillars.tsx**

```tsx
"use client";
import { useLocale } from "next-intl";
import { Car, PiggyBank, Shield, Home, Plane, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: Car,
    label: "Mobilité",
    sub: "Voiture, moto, vélo",
    href: (locale: string) => `/${locale}/particuliers/mobilite`,
  },
  {
    icon: PiggyBank,
    label: "Épargne",
    sub: "Pension, investissement",
    href: (locale: string) => `/${locale}/particuliers/epargner`,
  },
  {
    icon: Shield,
    label: "Protection",
    sub: "Santé, famille",
    href: (locale: string) => `/${locale}/particuliers/famille`,
  },
  {
    icon: Home,
    label: "Bâtiment",
    sub: "Incendie, vol",
    href: (locale: string) => `/${locale}/particuliers/habitation`,
  },
  {
    icon: Plane,
    label: "Voyage",
    sub: "Assistance voyage",
    href: (locale: string) => `/${locale}/particuliers/famille/voyage`,
  },
  {
    icon: Building2,
    label: "Entreprise",
    sub: "Employés, locaux",
    href: (locale: string) => `/${locale}/professionnels/entreprise`,
  },
];

export function ServicePillars() {
  const locale = useLocale();

  return (
    <section id="expertise" className="bg-off-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.a
                key={pillar.label}
                href={pillar.href(locale)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex-shrink-0 snap-start flex flex-col items-center gap-3 bg-white rounded-2xl border border-border p-6 w-40 sm:w-44 hover:border-gold hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-gold-pale flex items-center justify-center group-hover:bg-gold transition-colors">
                  <Icon size={22} className="text-gold group-hover:text-navy-dark transition-colors" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-navy-dark text-sm">{pillar.label}</p>
                  <p className="text-mid-gray text-xs mt-0.5 leading-tight">{pillar.sub}</p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

- [ ] **Step 3: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add src/components/sections/home/ServicePillars.tsx && git commit -m "feat: add ServicePillars home section (6 icon cards)"
```

---

## Task 7: Create CampaignCards component

**Files:**
- Create: `src/components/sections/home/CampaignCards.tsx`

Replaces `WhyBDTS` + `HomeCTA`. Four feature cards in a 2×2 grid.

- [ ] **Step 1: Create CampaignCards.tsx**

```tsx
"use client";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

export function CampaignCards() {
  const locale = useLocale();

  const cards = [
    {
      badge: "Campagne Été",
      heading: "Sérénité en déplacement : votre été sans compromis",
      body: "Les valises bouclées ? Comptez sur nous pour vos aventures estivales. Découvrez nos extensions de garantie voyage.",
      cta: "Explorer le pack voyage",
      href: `/${locale}/particuliers/famille/voyage`,
      image: "https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: "Investissement",
      heading: "AG Invest+ : réveillez votre épargne",
      body: "Un placement à échéance ou un montant à investir ? L'assurance-vie branche 21 qui combine stabilité et rendement.",
      cta: "En savoir plus",
      href: `/${locale}/particuliers/epargner`,
      image: "https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: "Entreprises",
      heading: "Regrouper vos assurances pros chez AG",
      body: "Avec Modulis, centralisez tout dans un seul dossier et profitez d'avantages exclusifs réservés aux PME belges.",
      cta: "Consulter l'offre",
      href: `/${locale}/professionnels/entreprise`,
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      badge: "Patrimoine",
      heading: "Assurer le futur de vos proches",
      body: "Solutions prévoyance et succession adaptées à la législation belge actuelle.",
      cta: "Prendre rendez-vous",
      href: `/${locale}/appointment`,
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.badge}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.heading}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-amber-400 text-navy-dark text-xs font-bold rounded-full">
                  {card.badge}
                </span>
              </div>
              {/* Body */}
              <div className="p-7">
                <h3 className="font-[family-name:var(--font-heading)] font-bold text-lg text-navy-dark leading-snug mb-3">
                  {card.heading}
                </h3>
                <p className="text-mid-gray text-sm leading-relaxed mb-5">
                  {card.body}
                </p>
                <a
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-dark hover:text-gold transition-colors"
                >
                  {card.cta} →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

- [ ] **Step 3: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add src/components/sections/home/CampaignCards.tsx && git commit -m "feat: add CampaignCards home section (4 featured cards)"
```

---

## Task 8: Create NewsSection component

**Files:**
- Create: `src/components/sections/home/NewsSection.tsx`

Replaces `Testimonials`. Displays the 3 most recent articles from the existing `articles.ts` data, sorted by date descending.

- [ ] **Step 1: Create NewsSection.tsx**

```tsx
"use client";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { articles } from "@/components/sections/news/articles";
import Image from "next/image";

function formatDate(dateStr: string, locale: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale === "nl" ? "nl-BE" : locale === "en" ? "en-GB" : "fr-BE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function NewsSection() {
  const locale = useLocale() as "fr" | "en" | "nl";
  const recent = [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section id="actualites" className="py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="font-[family-name:var(--font-heading)] font-black text-3xl sm:text-4xl text-navy-dark tracking-tight">
            Dépêches &amp; Analyses
          </h2>
          <a
            href={`/${locale}/news`}
            className="text-sm font-semibold text-gold hover:text-gold-dark transition-colors hidden sm:inline-flex items-center gap-1"
          >
            Tout lire →
          </a>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recent.map((article, i) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden border border-border hover:shadow-md transition-all duration-300 group"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title[locale]}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-gold uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-mid-gray text-xs">·</span>
                  <time className="text-xs text-mid-gray">
                    {formatDate(article.date, locale)}
                  </time>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] font-bold text-base text-navy-dark leading-snug mb-3 line-clamp-2">
                  {article.title[locale]}
                </h3>
                <p className="text-mid-gray text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt[locale]}
                </p>
                <a
                  href={`/${locale}/news`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-dark hover:text-gold transition-colors"
                >
                  Lire la suite →
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile "tout lire" */}
        <div className="mt-8 sm:hidden text-center">
          <a href={`/${locale}/news`} className="text-sm font-semibold text-gold hover:text-gold-dark transition-colors">
            Tout lire →
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -20
```

- [ ] **Step 3: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add src/components/sections/home/NewsSection.tsx && git commit -m "feat: add NewsSection home section (3 latest articles)"
```

---

## Task 9: Wire home page and delete old sections

**Files:**
- Modify: `src/app/[locale]/page.tsx`
- Delete: `src/components/sections/home/ThreePaths.tsx`
- Delete: `src/components/sections/home/WhyBDTS.tsx`
- Delete: `src/components/sections/home/HomeCTA.tsx`
- Delete: `src/components/sections/home/Testimonials.tsx`

- [ ] **Step 1: Replace page.tsx**

```tsx
import { Hero } from "@/components/sections/home/Hero";
import { ServicePillars } from "@/components/sections/home/ServicePillars";
import { CampaignCards } from "@/components/sections/home/CampaignCards";
import { NewsSection } from "@/components/sections/home/NewsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicePillars />
      <CampaignCards />
      <NewsSection />
    </>
  );
}
```

- [ ] **Step 2: Delete old home section files**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && \
  rm src/components/sections/home/ThreePaths.tsx \
     src/components/sections/home/WhyBDTS.tsx \
     src/components/sections/home/HomeCTA.tsx \
     src/components/sections/home/Testimonials.tsx
```

- [ ] **Step 3: Verify build — no broken imports**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1 | tail -30
```

Expected: `✓ Compiled successfully`, no errors about missing modules.

- [ ] **Step 4: Commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && git add -A && git commit -m "feat: wire Lovable home page (Hero→ServicePillars→CampaignCards→NewsSection)"
```

---

## Task 10: Final verification

- [ ] **Step 1: Full production build**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run build 2>&1
```

Expected: all ~100 routes compiled, no TypeScript errors, no missing images or imports.

- [ ] **Step 2: Start dev server and verify home page**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && npm run dev &
```

Open `http://localhost:3000/fr` and confirm:
- Header renders without AnnouncementBar
- Hero shows image (not video), headline, two CTAs
- ServicePillars shows 6 icon cards in a scrollable row
- CampaignCards shows 4 image cards in a 2×2 grid
- NewsSection shows 3 article cards
- Footer shows 3-column layout

- [ ] **Step 3: Check an inner page**

Open `http://localhost:3000/fr/particuliers/mobilite` and confirm:
- Header and Footer render correctly with new styles
- Page content unchanged

- [ ] **Step 4: Kill dev server and do final commit**

```bash
cd /Users/fred/Documents/VibeCoding/claudecode/bdts-website-v3 && kill %1 && git log --oneline -10
```

Expected: 7–8 commits visible, no uncommitted changes.
