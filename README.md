# Quiet Hour - Interactive Product Showcase

[![Quiet Hour showcase preview](https://apandrey12345.github.io/Quiet-Hour-Showcase/assets/preview.jpg)](https://apandrey12345.github.io/Quiet-Hour-Showcase/)

**[Open the interactive demo](https://apandrey12345.github.io/Quiet-Hour-Showcase/)**

This repository is a safe, self-contained portfolio demonstration of **Quiet
Hour (Тихий час)**, a location-based Progressive Web App created for temporary
food offers during quiet business hours.

The original product progressed from concept to a deployed Moscow pilot. This
showcase recreates the main customer and business experiences with fictional
venues, fictional analytics, and generated imagery. It has no production API,
database, credentials, tracking, or connection to real customer information.

## Primary creator

**Andrey Prokopyev - Founder, CEO, Product Designer, and Full-Stack Developer**

Andrey conceived the product and completed the majority of the work across:

- Product strategy, business model, and customer/business workflows
- UI/UX, visual identity, digital design, and branded physical table stands
- Customer PWA and business dashboard development
- Django backend, APIs, authentication, approval flows, offers, and analytics
- Geolocation, maps, email verification, password reset, and Web Push systems
- Testing, deployment, production diagnostics, and data-safety workflows
- B2B pitching, venue onboarding, objection handling, and relationship building
- Delivery of printed materials and supplies, launch logistics, and field feedback

AI tools were used as implementation accelerators, while product decisions,
integration, quality control, commercial outreach, and operational execution
were led by Andrey.

## What to explore

- Filter fictional nearby offers by category and radius
- Switch between list and map presentations
- Open a simulated live promo code
- Explore the business offer, profile, and analytics views
- Read the project ownership and architecture summary
- Test the responsive interface on desktop and mobile

## Technology

This public showcase intentionally uses only portable frontend technology:

- Semantic HTML
- Responsive CSS
- Vanilla JavaScript
- No framework, build step, account, analytics script, or external API

The original private production application used a modular JavaScript PWA,
Django and Django REST Framework, PostgreSQL, Leaflet and MapLibre, cached
geocoding, queued Web Push, transactional email, Caddy, and systemd services.

## Run locally

Open `index.html` directly, or serve the folder with any static web server:

```powershell
python -m http.server 4190
```

Then open `http://localhost:4190/`.

## Privacy and licensing

- Every venue and metric in the showcase is fictional.
- Food images were generated specifically for this portfolio demo.
- The original production repository, user data, business data, credentials,
  uploaded media, and infrastructure configuration are not included.
- The code and visual identity are provided for portfolio review; reuse is not
  granted without the creator's permission.
