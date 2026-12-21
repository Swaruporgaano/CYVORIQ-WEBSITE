# CYVORIQ Solutions — Corporate Website (`cyvoriq.com`)

Official corporate website repository for **CYVORIQ Solutions Private Limited** (CIN: `U38300DL2026PTC468010`), engineered for zero-cost static hosting on **Cloudflare Pages** with a serverless **AI Sales & Technical Assistant** and zero database dependencies.

* **Live Preview URL:** `https://cyvoriq-website.pages.dev`
* **Production Domain:** `https://cyvoriq.com` (and `https://www.cyvoriq.com`)
* **Unified Product Portal:** `https://cyvra.co.in`
* **Corporate LinkedIn:** `https://www.linkedin.com/company/145578704/`

---

## 1. Architecture & Zero-Cost Tech Stack (₹0 / Month)

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Source Control** | GitHub (`Swaruporgaano/CYVORIQ-WEBSITE`, `main` branch) | Version control and automatic CI/CD trigger |
| **Hosting & CDN** | Cloudflare Pages (`cyvoriq-website`) | Global static hosting, free SSL/TLS, automatic deployments on push |
| **AI Sales Agent** | Cloudflare Pages Function (`functions/api/chat.js`) + Google Gemini API (Free Tier) | Serverless `/api/chat` endpoint using encrypted `GEMINI_API_KEY` secret with graceful offline FAQ fallback |
| **Contact Forms** | Web3Forms (`assets/config.js`) + `mailto:` fallback | Zero-database inquiry routing directly to `hello@cyvoriq.com` |
| **Frontend** | Semantic HTML5, Modular CSS3 (`assets/styles.css`), Vanilla JS (`assets/site.js`) | Fast load times, zero framework bloat, zero horizontal overflow across all viewports |

---

## 2. Official Product Naming & Brand Standards

To maintain institutional consistency across marketing, compliance, and partner communications, all pages and scripts enforce the following rules:

1. **Product Nomenclature (Strict):**

   * **CYVRA Windows** (`erase.html`) — Live / Controlled Enterprise Release. Windows endpoint lifecycle & data sanitization software aligned with **NIST SP 800-88 (Rev. 1 & Rev. 2 aligned)** and DoD 5220.22-M, issuing **Report A** (Intake), **Report D** (Diagnostics), and **Report S** (Sanitization Verification).
   * **CYVRA Android** (`mobile.html`) — Enterprise Pilot / Early Access. 50-slot parallel Android device evidence platform across 7 evidence domains with SHA-256-paired PDFs and a strict zero-bypass security posture.
   * **CYVRA** (`https://cyvra.co.in`) — Unified platform and verification portal.
   * *Legacy names ("CYVRA Erase", "CYVRA Mobile") and any auction/bidding portal references (`bidx.html`, `cyvoriq.in`) are intentionally excluded from this corporate website.*

2. **Visual & Brand Identity:**

   * **Header & Footer:** Enterprise burnt-to-bright orange gradient (`#b83b08` → `#dd4f0b` → `#f26522`).
   * **Logo:** Full transparent brand lockup (`assets/logo-full-transparent.png`, extracted from `LOGO V1.jpg` containing the 3D isometric emblem + **CYVORIQ SOLUTIONS**). Never crop or place duplicate brand text beside it.
   * **Typography:** `Myriad Web Pro` (headings, bold text, navigation, metrics) and `Myriad Web Pro Condensed` (body copy), paired with Google Fonts `PT Sans` and `PT Sans Narrow` as metric-matched webfont fallbacks, plus `JetBrains Mono` for hashes and IDs.
   * **Security Visual Language:** Clean white and warm-ivory (`#fffaf5`) canvases accented with subtle light faded orange cryptographic circuit-trace and shield SVG strokes.
   * **Capability-First Positioning:** Zero individual promoter/team names or personal portraits; all messaging highlights engineering capability, cryptographic evidence, and partner value.

---

## 3. Repository Directory Structure

```text
CYVORIQ-WEBSITE/
├── index.html                        # Homepage (Hero, CYVRA Windows & Android, 7-Stage Pipeline, CPCB Partner Value, Videos)
├── erase.html                        # CYVRA Windows product page + Release Maturity Matrix + #itad-partners band
├── mobile.html                       # CYVRA Android product page (50-slot parallel hub, zero-bypass architecture)
├── compliance.html                   # Regulatory mapping (NIST SP 800-88 Rev. 1 & 2, DPDP Act 2023, RBI, ISO 27001, CPCB)
├── industries.html                   # Verticals (BFSI/NBFC/UCB, CPCB Recyclers/ITAD, Enterprise IT/GCCs, Healthcare, PSU)
├── verify-certificate.html           # Interactive Sample Verification Mode (CYV-2026-DEMO-001 & CYV-SAMPLE-2026-001)
├── resources.html                    # Executive Briefs (DPDP Act 2023, NIST SP 800-88 Rev. 2, ITAD Reuse Economics)
├── about.html                        # Capability-led company overview & corporate briefing video
├── contact.html                      # Web3Forms inquiry form, offices, direct emails, phone, and LinkedIn
├── careers.html                      # Engineering and solutions architecture roles
├── privacy-policy.html               # DPDP Act 2023 Privacy Policy (24-mo inquiry / 5-yr cert retention, 90-day SLA) & Cookie Notice
├── terms.html                        # Terms of Use & statutory evidence disclaimer
├── 404.html                          # Custom fallback page
├── robots.txt                        # Search engine crawl directives
├── sitemap.xml                       # XML sitemap for cyvoriq.com
├── README.md                         # Project documentation & maintenance runbook
├── functions/
│   └── api/
│       └── chat.js                   # Cloudflare Pages Function (POST /api/chat) powered by Gemini API
└── assets/
    ├── styles.css                    # Master enterprise design system (v4)
    ├── site.js                       # Products dropdown, mobile drawer, sample certificate verifier, contact form handler
    ├── chat.js                       # Frontend floating AI Sales Agent widget
    ├── config.js                     # Client-side Web3Forms Access Key configuration
    ├── cyvoriq-kb.json               # Structured knowledge base for the AI Sales Agent
    ├── logo-full-transparent.png     # Full transparent CYVORIQ SOLUTIONS logo
    ├── favicon.png                   # Browser tab icon
    ├── og-image.png                  # Open Graph social preview card
    ├── CYVORIQ_Sample_Report_ADS_Pack.pdf  # 3-page anonymized sample Report A / D / S auditor pack
    ├── img/
    │   ├── hero-enterprise.jpg       # Homepage hero visual (security shield + orange circuit strokes)
    │   ├── cyvra-windows-lab.jpg     # CYVRA Windows workstation & NVMe visual
    │   ├── cyvra-android-station.jpg # CYVRA Android 50-slot hub visual
    │   └── compliance-seal.jpg       # Cryptographic verification seal visual
    └── videos/
        └── about-cyvoriq.mp4         # Corporate overview video (faststart-optimized MP4)
```

---

## 4. Maintenance & Operations Runbook

### A. Updating or Adding Product Videos

The site supports three MP4 video slots inside `assets/videos/`:

1. **About CYVORIQ:** Replace `assets/videos/about-cyvoriq.mp4` whenever a revised corporate cut is ready (for example, to trim any legacy BidX mention).
2. **CYVRA Windows Walkthrough:** Upload `assets/videos/cyvra-windows.mp4` and replace the `.video-placeholder` block in `index.html` with a `<video controls preload="metadata" poster="assets/img/cyvra-windows-lab.jpg">` element.
3. **CYVRA Android Walkthrough:** Upload `assets/videos/cyvra-android.mp4` and replace the `.video-placeholder` blocks in `index.html` and `mobile.html` with a `<video controls preload="metadata" poster="assets/img/cyvra-android-station.jpg">` element.

* *Tip:* Keep MP4 files under **20 MB** (Cloudflare Pages enforces a 25 MB single-file limit).

### B. Activating the Web3Forms Contact Form

1. Verify `hello@cyvoriq.com` inside your Web3Forms dashboard (`https://app.web3forms.com`) and copy your **Access Key**.
2. Open `assets/config.js` in GitHub, click **Edit**, and paste the key:

   ```js
   window.CYVORIQ_WEB3FORMS_KEY = "YOUR-WEB3FORMS-ACCESS-KEY";
   ```
3. Commit the change. Until a key is added, the form gracefully falls back to opening the visitor's email client pre-addressed to `hello@cyvoriq.com`.

### C. Managing the AI Sales Agent (`GEMINI_API_KEY`)

* The Gemini API key is stored **only** as an encrypted Environment Variable Secret in Cloudflare Pages (**Workers & Pages → `cyvoriq-website` → Settings → Variables and Secrets → `GEMINI_API_KEY`**).
* **Never** commit API keys into GitHub files.
* To update what the AI assistant knows, edit `functions/api/chat.js` (system prompt & fallback replies) and `assets/cyvoriq-kb.json`.

### D. Updating Corporate & Compliance Details

* **Registered Office:** F-15/B, First Floor, Shree Phool Chand Complex, Hari Nagar Extension, Badarpur, New Delhi – 110044, India
* **Corporate Office:** Pride Sunrise Phase 2, Block A Flat 314, 3rd Floor, Bukkasagara Village, near Koppa Gate Junction, off Bannerghatta – Jigani Road, Bengaluru, Karnataka – 560083, India
* **Official Contacts:** `+91 8777802431` | `hello@cyvoriq.com` | `partners@cyvoriq.com` | `dpo@cyvoriq.com`
* **Regulatory Disclaimer:** CYVRA is a technology and evidence platform designed to produce structured, verifiable technical documentation supporting organizational compliance programs. CYVORIQ Solutions Private Limited does not provide legal advice, statutory auditing, or government certification.

---

## 5. Deployment Workflow

Every commit pushed or uploaded to the `main` branch of `Swaruporgaano/CYVORIQ-WEBSITE` automatically triggers a production build on Cloudflare Pages (typically completing in 30–60 seconds). No build command is required (`Build command: none`, `Build output directory: /`).