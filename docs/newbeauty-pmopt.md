# New Beauty Med Spa — Site Prompt

> A complete-site prompt written in the vocabulary of taste-skill (anti-slop editorial design), MengTo/Skills (GSAP + CSS motion), and algorithmic-art (generative accent work). Feed this to any LLM to reproduce or extend the site.

---

## Site Identity

**Type:** Service — luxury medical aesthetics spa  
**Name:** New Beauty Med Spa  
**Location:** 15622 Ventura Blvd, Encino, CA 91436  
**Phone:** (213) 223-7963  
**Email:** Newmedspa1@gmail.com  
**Booking URL:** https://api.leadconnectorhq.com/widget/group/ChfhJbuZKv0tpddfdb0E (GoHighLevel / LeadConnector — never replace with a fake form)

---

## taste-skill Framework

This is a **service site** (not product, not tech, not place). The brand's value proposition is *trust + transformation* — clients entrust their face and body to trained practitioners. Every design decision must reinforce that:

- **Real photography only.** Unsplash editorial spa/skincare photography. No AI-generated imagery presented as actual treatment outcomes.
- **One section per viewport.** Each scroll reveals one full-bleed section. No stacking of information-dense panels.
- **Hierarchy is gospel.** Section label (Manrope, 10–11px, wide letter-spacing, uppercase) → editorial H1/H2 (Cormorant Garamond, 72–96px, font-weight 300, italic accent on second word) → gold divider line → body copy (Manrope, 14px, 1.6 line-height, muted taupe).
- **Silence between sections.** Generous padding (py-24 to py-32). The page breathes.
- **Genuine CTAs only.** Every booking button opens the GoHighLevel widget. No decorative "Book Now" that leads nowhere.

### Design Tokens

```
ivory:     #F6F1EA   (page background, light sections)
champagne: #E5D5C3   (soft section tints, card borders)
gold:      #B89B79   (primary accent, divider lines, CTAs, check marks)
taupe:     #8A7B6E   (body copy, muted text)
espresso:  #493A32   (headings in light sections, dark section backgrounds)
charcoal:  #201C19   (hero background, darkest sections)
```

### Typography

```
--font-cormorant: 'Cormorant Garamond', serif    — headlines, editorial text
--font-playfair:  'Playfair Display', serif       — subheadings, featured quotes
--font-manrope:   'Manrope', sans-serif           — body, labels, buttons, captions
```

### Section Label Pattern

Every section opens with a small label component:
```tsx
<p className="font-manrope text-[10px] tracking-[0.2em] uppercase text-gold mb-4">
  Bundle & Save
</p>
```

### Gold Divider Pattern

After every major heading:
```tsx
<span className="block w-16 h-px bg-gold mx-auto my-6" />
// or for left-aligned:
<span className="block w-16 h-px bg-gold mb-6" />
```

---

## MengTo/Skills Motion Framework

### Tech Stack

- **Framer Motion** `AnimatePresence` + `motion.*` for page transitions, hero crossfades, section reveals
- **GSAP + ScrollTrigger** for scroll-driven text reveals and parallax (future enhancement path)
- **Tailwind CSS** for all layout and spacing — no inline style except for rare `animation:` values
- **Lenis / smooth-scroll** (future) for inertia scrolling
- **CSS Ken Burns** for hero image slow zoom:

```css
@keyframes kenburns {
  from { transform: scale(1) }
  to   { transform: scale(1.06) }
}
```

### Hero Slideshow

3 image slides (no video). Auto-advances every 6s, pauses on hover. Framer Motion `AnimatePresence mode="wait"` crossfades both the background image AND the headline text with separate `motion.div` keys so headline and image transition independently.

```tsx
// Background crossfade
<AnimatePresence mode="wait">
  <motion.div key={current}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    transition={{ duration: 1.2, ease: 'easeInOut' }}>
    <Image src={slide.src} fill className="object-cover" style={{ animation: 'kenburns 12s ease-in-out forwards' }} />
    <div className="absolute inset-0 bg-gradient-to-br from-charcoal/75 via-espresso/55 to-charcoal/70" />
  </motion.div>
</AnimatePresence>

// Content crossfade (separate key, slight delay)
<AnimatePresence mode="wait">
  <motion.div key={`content-${current}`}
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}>
    {/* headline, sub, CTAs */}
  </motion.div>
</AnimatePresence>
```

Controls: pill dot indicators (gold for active, 32px wide; ivory/40 for inactive, 8px), ‹ › arrow buttons with `backdrop-blur-sm border border-ivory/20`, current slide label fades with `AnimatePresence`.

### Micro-animations

- Treatment cards: `group-hover:scale-105` on the background image, `transition-transform duration-700`
- Package cards: `group-hover:border-gold transition-all duration-500`
- Buttons: `hover:bg-gold/90 transition-colors duration-300`
- Section reveals: `initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.6 }}`

### CSS Border Gradient Pattern (from MengTo)

For premium card borders:
```css
.glass-panel {
  background: rgba(246,241,234,0.7);
  border: 1px solid rgba(184,155,121,0.2);
  backdrop-filter: blur(8px);
}
```

### Progressive Blur Overlay (hero sections)

```tsx
<div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
```

---

## Stack

```
Next.js 14.2.35   App Router, TypeScript strict
Tailwind CSS 3.4  tailwind.config.ts extends theme with custom tokens
Framer Motion     AnimatePresence, motion components
Sanity v3         (sanity@5) — CMS for treatment content; studio stubbed in production
React 19          required by Sanity v5's @portabletext/editor
legacy-peer-deps  .npmrc flag required for npm install on Vercel
Vercel            vercel.json { "framework": "nextjs" } required
```

---

## Site Architecture (12 pages + 49 treatment detail pages)

```
/                     Homepage
/face                 All facial treatments (category page)
/body                 All body treatments (category page)
/face/[slug]          Individual treatment page (49 total — template-driven)
/body/[slug]          Individual treatment page
/packages             Treatment packages
/before-after         Gallery (placeholder — no fabricated patient results)
/about                Our Story
/contact              Contact + booking
/faq                  FAQs
/studio               Sanity CMS (stubbed in production build)
```

---

## Homepage Section Order

1. **HeroSection** — 3-slide crossfade slideshow, full-bleed, booking CTA
2. **IntroFacialBanner** — $60 introductory facial offer, "$250 value" framing, prominent gold CTA
3. **TreatmentsSection** — Featured face treatments grid with Unsplash editorial photography
4. **BodyTreatmentsSection** — Featured body treatments
5. **PackagesTeaser** — 2 image cards (Face Packages / Body Packages) + "Explore Our Packages" button — NO prices on homepage
6. **TestimonialsSection** — Social proof (no fabricated quotes)
7. **AboutTeaser** — Encino location, Our Story link
8. **ContactCTA** — Booking button + phone

---

## Treatment Pages

49 individual treatment pages generated from a local data array. Each page:
- Full-bleed hero image (Unsplash, treatment-specific)
- Section label + H1 (treatment name)
- Description, benefits list, what-to-expect
- Book CTA → GoHighLevel URL
- Related treatments

Match image to treatment visually. Never use a kitchen photo for HIFU, a hair-tools photo for CoolSculpting, or a formal-gown photo for a facial.

---

## Packages Data (10 packages — exact names, do not rename)

**Face:**
1. Lower Face Renewal
2. Neck Renewal
3. The Eye Renewal
4. Complete Face Renewal
5. The Signature Face & Neck *(featured, $5,000 package price)*

**Body:**
6. Waistline Renewal
7. Thigh Contour & Smooth
8. Lift & Contour
9. Arm Sculpt & Smooth
10. Full Body Contouring

Packages show `priceDisplay` and `valueDisplay` on the /packages page but NOT on the homepage teaser. The `treatmentPrices` field (per-treatment retail values) renders per line item on the packages page only. Never invent prices.

---

## Intro Facial Banner

Prominent homepage banner between hero and treatments grid:
- Headline: "Your First Facial" or "Introductory Facial"
- Price: $60
- Value framing: "$250 value"
- CTA → GoHighLevel booking URL

```tsx
<section className="py-16 bg-espresso text-ivory">
  <div className="max-w-4xl mx-auto px-6 text-center">
    <p className="section-label text-gold mb-4">New Clients</p>
    <h2 className="font-cormorant text-5xl font-light mb-2">
      Your First Facial<br />
      <em className="text-gold italic">$60</em>
    </h2>
    <p className="font-manrope text-sm text-ivory/60 mb-2">A $250 value — your introduction to the New Beauty experience.</p>
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-gold px-10 py-4 text-sm">
      Book for $60
    </a>
  </div>
</section>
```

---

## Content Rules (non-negotiable)

1. No unsupported medical claims. Use "may help", "clients report", "designed to".
2. No invented treatments or renamed treatments.
3. No fabricated testimonials, before-and-after results, or AI-generated treatment photos presented as outcomes.
4. No invented doctors, certifications, or awards.
5. All booking buttons use: `https://api.leadconnectorhq.com/widget/group/ChfhJbuZKv0tpddfdb0E`
6. Never replace the booking system with a form.

---

## About Page — Our Story (verbatim)

> Located in the heart of Encino, New Beauty Med Spa pairs advanced aesthetic treatments with attentive, one-on-one care. For more than four years, we've welcomed thousands of clients and built our experience around helping each person feel informed, comfortable, and cared for.
>
> We believe the details matter. From listening closely to your goals and explaining your options to making your visit easy from the moment you arrive, our team is here to make every step feel considered. Onsite parking is conveniently located right in front of the spa.
>
> Whether you're exploring a facial, skin tightening, body contouring, or injectables, we'll help you find an approach tailored to you—with a focus on refreshed, natural-looking results.

Stats: 10+ Years of Excellence · 49+ Treatments Offered · 5★ Client Rating · 100% Non-Surgical Focus

---

## Contact Page

Address: 15622 Ventura Blvd, Encino, CA 91436  
Parking badge: "Free onsite parking — right in front of the spa"  
Phone: (213) 223-7963  
Email: Newmedspa1@gmail.com

---

## Nav Order

Packages · Face · Body · Before & After · About · Contact

Logo: `/public/logo.png` (line-art face/leaf design, 889×906 JPEG)

---

## Algorithmic Art Notes

Generative art (p5.js, algorithmic patterns) is not used in the site's production build. However, the gold divider line (`<span className="gold-line" />`), the vertical decorative lines flanking the hero, and the floating scroll indicator are inspired by the same desire for precise, restrained geometric ornament. If adding a particle or generative accent in the future, use it only in the hero section background at very low opacity and restrict to the gold/ivory palette. Never overpower photography.
