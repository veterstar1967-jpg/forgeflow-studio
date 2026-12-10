# ForgeFlow Studio — Project Passport

**Studio Name:** ForgeFlow Studio  
**Contact Email:** `veterstar1967@gmail.com`  
**Status:** Launch-Ready — All 3 media assets (`demo-video.mp4`, `demo-voiceover.mp3`, `sample-guide.pdf`) live and verified  
**Aesthetic:** High-Contrast Modern Dark & Vibrant Bento (`#0B0F19`, `#111827`, `#F8FAFC`, Indigo `#6366F1` → Cyan `#06B6D4` → Emerald `#10B981`)  
**Stack:** 100% Pure HTML5, CSS3, Vanilla JS (zero external frameworks or build steps)  

---

## 1. Directory Structure

```text
ForgeFlow Studio/
├── index.html                              # Main agency portfolio, hero lead-gain widget, filterable showcase & configurator
├── style.css                               # Dark/light Bento stylesheet, glassmorphism, responsive drawer & print rules
├── script.js                               # Mobile drawer, hero widget math, showcase filter tabs, copy-email toast & mailto
├── PROJECT_PASSPORT.md                     # Architecture, asset wiring & package reference
├── assets/                                 # Media & commercial PDF folder (all 3 assets live & verified)
│   ├── README.txt                          # Exact filename instructions
│   ├── demo-video.mp4                      # Live & verified — 30–60s promo video
│   ├── demo-voiceover.mp3                  # Live & verified — English voiceover sample
│   └── sample-guide.pdf                    # Live & verified — B2B commercial service & pricing guide sample
└── demos/                                  # Standalone interactive B2B calculator demos
    ├── remodel-quote-calculator.html       # Home Remodeling & Kitchen Cost Estimator
    ├── agency-roi-calculator.html          # Marketing Agency & Ad Spend ROI Calculator
    └── cleaning-service-estimator.html     # Commercial & Residential Cleaning Quote Tool
```

---

## 2. Key Interactive Features

1. **Sticky Glassmorphism Navbar & Mobile Drawer (`index.html`, `style.css`, `script.js`):**
   - Smooth-scroll links (`#showcase`, `#services`, `#process`, `#pricing`), glowing `Start a Project` CTA, and accessible mobile hamburger drawer.
2. **Hero Mini Lead-Gain Preview Widget (`#heroTraffic`, `#heroCvr`):**
   - Visitors slide monthly website traffic and current conversion rate to preview projected leads with an interactive estimator (+2.4x lift).
3. **Filterable Showcase (`#showcase`):**
   - Working JS filter pills (`All Projects`, `Web Calculators`, `Video & Voiceover`, `Commercial PDFs`) with smooth fade/scale transitions.
4. **3 Standalone Interactive Demos (`demos/`):**
   - Real-time JS calculations, dynamic visual breakdown bars/KPIs, `Print / Save Quote` (`window.print()`), and `← Back to ForgeFlow Studio` (`../index.html`) top bar.
5. **Direct Inquiry Configurator (`#contact`):**
   - Service pill selector + niche/goal inputs generating a pre-formatted `mailto:veterstar1967@gmail.com` inquiry, plus one-click `Copy Email` with toast notification.

---

## 3. Service Packages & Pricing

| Package | Price | Highlights |
| :--- | :--- | :--- |
| **Custom Interactive Calculator** | **$75 – $149** | Custom estimator, brand styling, Print/PDF quote, 1-line embed, $0/mo fees |
| **Commercial PDF Guide / Price List** | **$65** | 5–10 page branded price guide, tiered tables, print & web ready |
| **Promo Explainer Video + Pro Voiceover** | **$95** | 30–60s promo video, English voiceover, captions, 16:9 + 9:16 |
| **All-In-One Growth Bundle** *(Most Popular)* | **$240** | Calculator + 10-page PDF Guide + 45s Promo Video, 48h priority delivery |
