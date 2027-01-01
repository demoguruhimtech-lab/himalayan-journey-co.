# Project memory

## Product intent & audience

- Single-page marketing site for "Explore North India Travels," a Himalayan travel/cab operator based in Shoghi, Himachal Pradesh (Bhupender Sharma and Yugal Sharma).
- Audiences: travelers seeking Shimla/Manali/Spiti cab services, tour packages, honeymoons, family trips, group and pilgrimage journeys.
- Primary conversion goal: WhatsApp enquiry (wa.me link with a specific number held in `.bolt/prompt`/code, not in memory); secondary conversion: click-to-call.
- Sections built: hero, destinations, packages, cab services (Sections 07–14 include Why Travel With Us, Special Travel Experiences, masonry gallery, reviews, trip planner form, contact, hours, footer).

## Brand personality & voice

- Premium international Himalayan travel brand; cinematic, trustworthy, local-expert tone.
- "Discover more. Travel better. Experience North India."
- CTA style: "GET A CAB QUOTE" (uppercase).
- Strict no-fabrication policy: no invented vehicle brands/models, fleet sizes, customer quotes, review names, profile photos, or unverified social links.

## Visual design & UX direction

- Palette: dark forest green, warm ivory, elegant golden accents; dark forest-green footer.
- Premium editorial layouts, cinematic mountain-road photography, five-star rating visual styling for reviews (5.0/5, 30 Google Reviews).
- Framer Motion for entrance/scroll-reveal animations, image hover zoom, card animations; respect `prefers-reduced-motion`; avoid excessive animation.
- Sticky transparent navbar, smooth scrolling, floating WhatsApp button + mobile floating call button, gallery lightbox (prev/next, keyboard nav), touch-friendly mobile nav, no horizontal overflow.
- Gallery: responsive masonry using all suitable photos from `src/assets/`, imported directly into React (no JSON image management, no Base64).

## Decisions, constraints & rationale

- Framework: Vite + React; single page, no extra routes; reusable components; clean architecture with lazy-loaded, responsive images.
- Enquiry form (14 fields incl. dates, traveller counts, requirement/hotel/cab options) with validation (name, phone, destination, valid dates, end > start, ≥1 traveller) and WhatsApp-encoded message on submit; success message only — never claims confirmed booking. Alternative "Call Now" button.
- Contact details and exact Google Maps iframe come from user-provided data; email omitted (unverified).
- Operating hours shown with note to confirm availability for specific bookings.
- SEO: LocalBusiness/TravelAgency structured data, OG metadata, semantic HTML; specific title/description strings defined in source.
- Verification: typecheck/tests/build pass; one historical fix — guard lightbox selected-image lookup and use latest index in delayed click callbacks. Bundle-size warning from many photos is non-blocking.
- Dependency install quirks existed in workspace (Bun unavailable, npm resolver errors resolved); not an app-code concern.

## Open questions & assumptions

- Assumed provided photos (rafting, Spiti, monasteries, snow, roads, vehicles) cover all gallery categories; group travel photos pending if not supplied.
- Social links and email intentionally excluded until verified; add when confirmed.
- Copyright year hardcoded as 2027 per instruction — confirm whether it should be dynamic.
- Fleet details (brands, models, capacity) deliberately omitted pending real data.