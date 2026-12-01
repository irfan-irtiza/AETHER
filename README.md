# AETHER // KINETIC

> **Production-Grade Luxury Streetwear & Custom Sneaker E-Commerce Platform**  
> High-contrast dark editorial luxury aesthetic built with React, Vite, Tailwind CSS, Express, and modern security hardening.

---

## 💎 Visual Identity & Trending 2026 UI/UX

- **Aesthetic & Color System:** High-contrast dark editorial luxury.
  - Primary Canvas: Deep Charcoal Obsidian (`#0A0A0C`)
  - Elevated Cards / Surfaces: Elevated Obsidian & Slate (`#141418`, `#101014`)
  - Primary Typography: Crisp Alabaster (`#F5F5F7`), Muted Slate Subtitles (`#8E8E93`)
  - High-Intent Accents: Electric Crimson (`#FF3B30`) & Kinetic Amber (`#FF9F0A`)
  - 1px hairline borders (`rgba(255, 255, 255, 0.08)`) with subtle tactile glow highlights.
- **Typography & Geometry:** Space Grotesk / Syne display headers paired with clean Plus Jakarta Sans / Inter body copy.
- **Custom Brand Monogram:** Bespoke geometric SVG monogram ("AK" kinetic vector emblem) rendered in sticky glassmorphic navbar, editorial footer, and favicon.
- **Asymmetric Bento-Grid Hero:** Editorial release countdown, high-fashion imagery, tactical material specification badges, and instant quick-bag action.
- **Interactive Product Showcase (PDP):**
  - Simulated 3D / 360-degree angle studio toggle (Hero profile, Dorsal aerial, Outsole tread geometry, Macro craftsmanship texture).
  - Tactical hover zoom magnifier lens revealing micro-texture fibers and titanium lattice.
  - Live colorway switcher dynamically updating product imagery and swatches.
  - Metric size guide matrix with true-to-fit recommendations.
- **Real-Time Faceted Filtering & Search:**
  - Faceted filters by classification (Footwear/Sneakers, Modular Outerwear, Technical Bottoms, Slings & Accessories), size, price ceiling slider, and in-stock toggle.
  - Instant predictive search bar with live suggestion tags and direct piece preview.
- **Slide-Over Drawer Cart:**
  - Live quantity adjustments and item removal.
  - Free shipping progress gauge ($250 threshold) with live motivational cues.
  - Server-side promotional code validation (`KINETIC20`, `ARCHIVE10`, `AETHERVIP`).
- **Single-Page Frictionless Checkout:**
  - Input sanitization on consignee and dispatch inputs.
  - Luhn card number formatting and CVV masking.
  - Server-calculated taxes and shipping with signed cryptographic order authorization.
  - Confetti celebration, unique order number (`AK-XXXX-XXXX`), and courier tracking code (`KNTX-XXXX-EXP`).
- **Mobile-First Responsiveness:**
  - Dedicated sticky bottom action bar on mobile PDP views with instant commission CTA.

---

## 🔒 Security Architecture & Secrets Isolation

1. **Strict Secrets Isolation:**
   - Private keys (`PAYMENT_GATEWAY_SECRET_KEY`, `ORDER_SIGNING_SECRET`, `ADMIN_API_SECRET_KEY`) exist exclusively on the server in `.env`.
   - Never prefixed with `VITE_` or exposed to the client bundle.
2. **Repository Protection:**
   - `.gitignore` strictly excludes all `.env`, `.env.*`, `node_modules`, `dist`, and build logs.
   - `.env.example` provides documented placeholders for production deployments.
3. **Web Hardening Middleware:**
   - **Helmet:** Content-Security-Policy (CSP), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`.
   - **Anti-Probe Shield:** Intercepts and blocks any attempt to probe `/.env`, `/.git`, or server configuration files with immediate 404/rejection.
   - **Rate Limiting:** Protects `/api` endpoints against automated brute-force attacks and abuse.
   - **Input Sanitization:** Strips HTML/script injection vectors on search, promo, and checkout requests.
   - **Server-Side Price Enforcement:** Cart totals and discounts are strictly re-verified against the server-side archive database before payment authorization.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ (Node v24 tested)
- npm v9+

### 1. Install Dependencies
```bash
# Install server dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..
```

### 2. Configure Environment Secrets
```bash
cp .env.example .env
```

### 3. Build & Run Production Application
```bash
# Build the client production bundle
npm run build

# Start the secure server
npm start
```
The application will be live at: **`http://localhost:5000`**

### 4. Run Automated Verification Tests
```bash
npm test
```

---

## 🧪 Verified API Endpoints

- `GET /api/health` — System status and security health audit
- `GET /api/products` — Faceted catalog filtering and sorting
- `GET /api/products/search/suggest` — Instant predictive search suggestions
- `GET /api/products/:id` — Full product specification with multi-angle studio assets
- `POST /api/promo/validate` — Real-time server-side promo code verification (`KINETIC20`, `ARCHIVE10`, `AETHERVIP`)
- `POST /api/checkout/create-intent` — Cryptographically signed payment intent creation
- `POST /api/checkout/process-order` — Sanitized order settlement and receipt dispatch
