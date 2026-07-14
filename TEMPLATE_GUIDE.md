# Multi-Purpose Bootstrap Template Developer Guide

This guide explains how to adapt, scale, and customize this codebase for **15+ different business websites**. It breaks down the folder structure, style tokens, and SEO best practices.

---

## 1. Folder Structure Tree

```text
template-for-basic-website-full-optimized/
├── index.html                  # Main landing page template (Header, Hero+Form, About, Gallery, FAQ, Testimonials, Footer)
├── TEMPLATE_GUIDE.md           # Developer guide & niche presets (this file)
└── assets/
    ├── css/
    │   ├── variables.css       # Design tokens (Typography, responsive variables, custom colors)
    │   └── style.css           # Extends Bootstrap 5.3; handles custom animations and sections
    ├── js/
    │   └── main.js             # Vanilla JS: Sticky header, navigation spy, FAQ accordions, filters, validations
    └── images/                 # Local image directory for assets (Favicons, logos)
```

---

## 2. Adapting Styles for 15+ Business Niches

By modifying the CSS custom properties in [variables.css](file:///e:/Pratice/template-for-basic-website-full-optimized/assets/css/variables.css), you can change the entire aesthetic of the website instantly.

Here are 5 color and font presets you can copy-paste directly into `variables.css` to match different industries:

### Preset A: Medical, Dental, or Clinic
* **Typography:** `Outfit` (Display) + `Inter` (Body)
* **Vibe:** Clean, clinical, trustworthy.
```css
:root {
  --primary-color: #0284c7;       /* Calm Sky Blue */
  --primary-hover: #0369a1;
  --secondary-color: #0f172a;     /* Professional Deep Slate */
  --accent-color: #0ea5e9;
  --bg-primary: #ffffff;
  --bg-secondary: #f0f9ff;        /* Soft Blue Tint */
  --text-dark: #0f172a;
  --text-muted: #475569;
  --radius-md: 8px;               /* Square, tidy corners */
}
```

### Preset B: Gym, Personal Trainer, or Sports Niche
* **Typography:** `Cabinet Grotesk` or `Outfit` (Display, Ultra-Bold) + `Plus Jakarta Sans` (Body)
* **Vibe:** Energetic, high-contrast, aggressive.
```css
:root {
  --primary-color: #dc2626;       /* Energetic Red */
  --primary-hover: #b91c1c;
  --secondary-color: #090d16;     /* Dark Mode default or near black */
  --accent-color: #f59e0b;        /* Amber */
  --bg-primary: #ffffff;
  --bg-secondary: #fef2f2;        /* Soft red tint background */
  --text-dark: #090d16;
  --text-muted: #52525b;
  --radius-md: 4px;               /* Sharp, technical corners */
}
```

### Preset C: Legal, Accounting, or Consulting Firm
* **Typography:** Serif for Display (e.g., `Playfair Display`) + `Plus Jakarta Sans` (Body)
* **Vibe:** Sophisticated, premium, traditional.
```css
:root {
  --primary-color: #854d0e;       /* Deep Gold / Brass */
  --primary-hover: #713f12;
  --secondary-color: #1a202c;     /* Ink Dark Gray */
  --accent-color: #164e63;        /* Deep Cyan */
  --bg-primary: #ffffff;
  --bg-secondary: #fafaf9;        /* Off-white paper background */
  --text-dark: #1a202c;
  --text-muted: #4a5568;
  --radius-md: 0px;               /* Ultra premium square edges */
}
```

### Preset D: Restaurant, Bakery, or Cafe
* **Typography:** Warm Sans Display + Plus Jakarta Sans Body
* **Vibe:** Warm, cozy, culinary-focused.
```css
:root {
  --primary-color: #d97706;       /* Warm Terracotta / Orange */
  --primary-hover: #b45309;
  --secondary-color: #292524;     /* Stone Dark Gray */
  --accent-color: #10b981;        /* Fresh Emerald */
  --bg-primary: #ffffff;
  --bg-secondary: #fffbeb;        /* Warm Vanilla Tint */
  --text-dark: #292524;
  --text-muted: #57534e;
  --radius-md: 16px;              /* Soft rounded curves */
}
```

---

## 3. SEO Optimization Checklist

Make sure to perform these steps before launching each site:

1. **Title & Meta Tags (Lines 8-15):** Update description, keywords, and primary target keyword in `<title>`. Keep description between 150-160 characters.
2. **Canonical Link (Line 14):** Ensure `<link rel="canonical">` points to the absolute domain path to prevent duplicate content flags.
3. **Open Graph & Twitter Cards (Lines 17-31):** Update titles, URLs, and image links so they look professional when shared on social networks.
4. **Structured Data Schema (Lines 39-86):** Edit the JSON-LD snippet in `index.html` with:
   - Specific `@type` (e.g., `Dentist`, `Gym`, `LegalService`, `FoodEstablishment`).
   - Physical address, coordinates (latitude/longitude), and telephone number.
   - Operating hours and social profile handles (`sameAs` array).
5. **Image Optimizations:** Ensure all image tags have descriptive, keyword-rich `alt` tags and `loading="lazy"` enabled (except for hero images).

---

## 4. Developer Quality Checklist (Pre-Flight)

* **Contrast Check:** Verify that text passes WCAG AA contrast standard (4.5:1 ratio for normal text).
* **CTA Button Wrap:** Buttons must fit on one line on desktop. Adjust label lengths (max 2-3 words).
* **Responsive Breakpoints:** Confirm the hamburger menu opens correctly, and the columns stack into a single column at widths `< 768px`.
* **Zero Console Errors:** Verify that form handlers submit properly without throwing errors in the browser console.
