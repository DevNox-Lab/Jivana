# Restaurant Jivana — Sales Demo Website

A premium, mobile-responsive React + Vite + Tailwind frontend demo for **Restaurant Jivana**, a sea-facing restaurant in El Jadida, Morocco.

The site is designed as a **client-facing sales demo** that shows how Jivana can convert Instagram, Facebook, Google, and paid-ad traffic into sea-view table reservations, dinner bookings, menu views, calls, and directions — instead of letting that attention dissolve in a social feed.

## Positioning

> **Sea-facing dining, live music, and rooftop evenings in El Jadida.**

Because Jivana’s public Google rating is 3.9 (with 218 five-star reviews), the demo deliberately leads with **location, experience, social reach, and reservations**, while using the website to *shape* customer trust through a polished, owned narrative.

## Stack

- React 18 (functional components)
- Vite 5
- Tailwind CSS 3 (custom seaside palette: ocean / sand / sunset / gold / charcoal)
- `framer-motion` for subtle scroll animations
- `lucide-react` for icons
- No backend — forms are frontend-only

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data/
    │   └── businessData.js          # All business info, menu, offers, etc.
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── SocialAdsConversionSection.jsx
        ├── TrustReputationSection.jsx
        ├── SeaViewExperienceSection.jsx
        ├── ReservationSection.jsx
        ├── MenuSection.jsx
        ├── LiveMusicEveningSection.jsx
        ├── OffersAdLandingSection.jsx
        ├── FamilyTouristGroupSection.jsx
        ├── ReviewsSection.jsx
        ├── AccessibilityConvenienceSection.jsx
        ├── LocationSection.jsx
        ├── FinalCTA.jsx
        ├── Footer.jsx
        ├── Icon.jsx
        ├── Logo.jsx
        └── SectionHeader.jsx
```

## Editing business data

All copy, contact info, menu items, badges, offers, hours, social links, and ratings live in:

```
src/data/businessData.js
```

Update once, and the change ripples through every section.

## Sections

1. **Header / Navbar** — branding, nav, Call Now + Reserve CTAs
2. **Hero** — sea-facing badges, three CTAs, premium seaside visual
3. **Social & Ads Conversion** — Instagram, Facebook, paid ads → website funnel
4. **Trust & Reputation** — 3.9 rating, 411 reviews, Restaurant Guru badge
5. **Sea-View Experience** — rooftop, outdoor, romantic, sunset, tourist-friendly
6. **Reservation** — frontend-only booking form with seating + occasion
7. **Digital Menu** — categories, search, labels, prices in MAD, "Add" buttons
8. **Live Music & Evening** — cocktails, happy hour, late-night, weekend energy
9. **Offers / Ad Landing** — sea-view dinner, brunch, happy hour, birthday, live music
10. **Family · Tourists · Groups** — kids menu, high chairs, free parking
11. **Reviews** — placeholder reputation messaging
12. **Accessibility & Convenience** — Wi-Fi, parking, payments, accessible facilities
13. **Location** — embedded Google Maps + contact + opening hours
14. **Final CTA** — internal note + customer-facing reservation CTA

## Notes

- All images are tasteful CSS gradient placeholders (no real photos), so the demo is safe to show without licensing concerns.
- Forms have no backend wiring — they show a polished confirmation state for demo purposes only.
- Map uses Google Maps embed at the provided coordinates (33.2533258, -8.526833).
