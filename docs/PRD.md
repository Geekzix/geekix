# Geekix Landing Page — Product Requirements Document (PRD)

**Document version:** 1.0  
**Status:** Draft  
**Product:** Geekix corporate / brand landing page  
**Primary audience:** Individuals, businesses, potential partners, and future team members  
**Initial market:** Myanmar, with an international-ready brand and website

---

## 1. Product Overview

### 1.1 Vision

Create a distinctive, premium-feeling landing page for **Geekix**, an independent product-driven technology company with two divisions:

- **Geekix Life** — technology products designed to improve everyday life and make useful technology accessible to everyone.
- **Geekix Business** — commercial software and digital solutions that help organizations operate better.

The landing page should introduce Geekix as one coherent company while making the two divisions easy to understand.

### 1.2 Brand statement

**Technology for everyone. Solutions for every organization.**

Supporting message:

Geekix builds thoughtful digital products for everyday life and powerful software for organizations. We turn real problems into useful, reliable technology.

### 1.3 Website goals

1. Establish a memorable and credible Geekix brand.
2. Explain the two-division model clearly.
3. Communicate the company's product philosophy and engineering mindset.
4. Create a home for current and future Geekix products.
5. Give visitors clear paths to explore Life, Business, and contact Geekix.
6. Make the brand feel distinctive rather than like a generic SaaS or software-agency template.

### 1.4 What this website is not

- Not a generic software development agency website.
- Not a product dashboard or application.
- Not a long corporate profile full of claims and statistics.
- Not a product catalogue with products that have not launched.
- Not a copy of Apple's or Nothing's website. Their design languages are inspiration only; Geekix must have its own visual identity.

---

## 2. Target Audiences

| Audience | What they need to understand | Desired action |
|---|---|---|
| Everyday users | Geekix creates useful products for people | Explore Geekix Life |
| Business owners and decision-makers | Geekix builds software that addresses organizational problems | Explore Geekix Business / Contact |
| Potential partners | Geekix has a clear vision and product strategy | Start a conversation |
| Potential team members | Geekix values thoughtful engineering and meaningful products | Learn about Geekix / Contact |

---

## 3. Brand and Visual Direction

### 3.1 Creative concept: “Human technology. Engineered with intent.”

Combine two visual influences:

**From iOS / Apple-inspired design**
- Calm, spacious layouts.
- Strong typography hierarchy.
- Refined spacing and alignment.
- Subtle depth, translucency, and layered surfaces used sparingly.
- Smooth, purposeful transitions.
- Clear content hierarchy and excellent responsive behavior.

**From Nothing-inspired design**
- High-contrast black-and-white foundation.
- Technical, editorial typography.
- Grid-based compositions.
- Dot-matrix, modular, or glyph-inspired graphic details.
- Hardware-like precision and visible structure.
- Unexpected layouts and bold negative space.

**Geekix's own identity**
- A warm, human-centered technology brand with an experimental engineering edge.
- Minimal at first glance, expressive on closer inspection.
- A recognizable visual system built around a custom Geekix graphic motif—not copied glyphs or brand assets.
- The two divisions should feel related but have distinct visual personalities.

### 3.2 Visual principles

1. **Clarity before decoration:** Every visual element must support the message or navigation.
2. **Precision:** Use a consistent grid, deliberate alignment, and carefully controlled spacing.
3. **Contrast:** Use large-scale typography and strong light/dark contrast to create visual interest.
4. **Restraint:** Avoid excessive gradients, glass effects, shadows, and animation.
5. **Humanity:** Avoid making the brand feel cold, overly futuristic, or difficult to approach.
6. **Originality:** Create custom compositions, icons, and motion behavior for Geekix.

### 3.3 Suggested color system

Use a mostly monochrome palette, with a restrained accent.

| Token | Suggested value | Usage |
|---|---|---|
| Ink | `#111111` | Primary text and dark surfaces |
| Paper | `#F5F5F2` | Main light background |
| Pure White | `#FFFFFF` | Cards and contrast surfaces |
| Graphite | `#777777` | Secondary text |
| Line | `#D9D9D4` | Borders and dividers |
| Signal Lime | `#C8F169` | Small highlights and interactive accents |

The accent is a proposal, not a fixed requirement. It should be used sparingly—never as a large default background on every section. Ensure accessible contrast for text and controls.

### 3.4 Typography

Use a modern sans-serif family with a clear distinction between display and interface text.

Suggested direction:
- Display: Geist, Inter Tight, or a similar expressive grotesk.
- Body/UI: Inter, Geist Sans, or system sans-serif.
- Technical labels: a restrained monospace family such as Geist Mono.

Typography requirements:
- Oversized hero headline with controlled line breaks.
- Short readable body copy.
- Uppercase micro-labels for section identifiers and technical annotations.
- Avoid using monospace for long paragraphs.
- Use responsive type scaling with `clamp()`.

### 3.5 Graphic language

Create an original Geekix visual system using:
- A custom dot/grid pattern.
- Thin technical rules and measurement marks.
- Abstract modular shapes representing connected systems.
- A custom G-inspired symbol or modular mark.
- Small index labels such as `01 / LIFE` and `02 / BUSINESS`.

Do not use fake technical specifications, decorative code, or meaningless data just to make the site look technical.

---

## 4. Information Architecture

Primary navigation:

- Home
- Life
- Business
- About
- Contact

Header behavior:
- Desktop: compact horizontal navigation.
- Mobile: simplified menu with an accessible menu button and clear close behavior.
- The Geekix wordmark links to the homepage.
- Header may become slightly more compact after scrolling, but must not distract from content.

Recommended page structure:

1. Header
2. Hero
3. Division introduction
4. Geekix Life feature
5. Geekix Business feature
6. Philosophy / how Geekix works
7. Product showcase or “What we're building”
8. Closing call to action
9. Footer

For the first release, Life, Business, About, and Contact may be sections on the homepage with anchor links. Do not create empty routes just to fill the navigation.

---

## 5. Page Requirements

### 5.1 Header

**Purpose:** Establish brand identity and provide simple navigation.

Content:
- Geekix wordmark / logo.
- Navigation links: Life, Business, About.
- Primary CTA: `Let's talk` or `Contact`.

Behavior:
- Sticky or fixed header with a subtle background treatment after scrolling.
- Smooth anchor navigation.
- Visible keyboard focus states.
- Mobile menu supports keyboard and screen-reader use.
- Do not use an oversized pill-shaped navigation bar if it weakens the editorial visual direction.

### 5.2 Hero section

**Purpose:** Explain Geekix immediately and create a memorable first impression.

Suggested copy:

Eyebrow:
`INDEPENDENT TECHNOLOGY COMPANY`

Headline:
**Technology for everyone.  
Solutions for every organization.**

Supporting text:
`We build thoughtful digital products for everyday life and powerful software that helps organizations move forward.`

Primary CTA:
`Explore our world`

Secondary CTA:
`Talk to Geekix`

Visual direction:
- A bold typographic composition.
- A custom animated modular/dot-grid graphic that subtly connects two visual systems.
- The graphic should hint at the two divisions without looking like a generic network illustration.
- Use a distinctive layout, such as an oversized headline paired with a compact technical index panel.
- The first screen must communicate the brand even if animation is disabled.

Acceptance criteria:
- Visitors can identify Geekix as a technology product company.
- The two-part vision is understandable without scrolling.
- Both CTAs have clear destinations.
- Headline remains readable on small screens.

### 5.3 Division introduction

**Purpose:** Introduce the two divisions as equal parts of Geekix.

Section label:
`TWO DIRECTIONS. ONE PURPOSE.`

Headline:
**Different problems. One belief in better technology.**

Create two large editorial feature panels.

#### Panel A — Geekix Life

Label:
`01 / FOR EVERYONE`

Title:
**Technology that makes everyday life better.**

Description:
`Useful, accessible digital products built around real human needs.`

CTA:
`Explore Life`

Visual:
- More open, warm, and approachable.
- Light surface, subtle organic geometry, or a human-centered abstract composition.
- Avoid generic stock photos of people using phones.

#### Panel B — Geekix Business

Label:
`02 / FOR ORGANIZATIONS`

Title:
**Software that moves organizations forward.**

Description:
`Thoughtful business systems that simplify operations and help teams do their best work.`

CTA:
`Explore Business`

Visual:
- More structured and systematic.
- Grid-based layout, modular forms, and precise technical details.
- Avoid generic dashboard screenshots unless a real Geekix product exists.

Interaction:
- Panels may have subtle hover or focus transitions.
- Both panels must remain fully usable on touch devices.
- Do not rely on hover to reveal essential information.

### 5.4 Geekix Life feature section

**Purpose:** Explain the public-facing division and its intent.

Suggested content:

Section label:
`01 — GEEKIX LIFE`

Headline:
**Good technology should belong to everyone.**

Body:
`We explore everyday challenges and turn them into simple, useful digital experiences. From learning to personal wellbeing, our goal is to make technology more accessible and meaningful.`

Optional principle tags:
- Human-centered
- Accessible by design
- Useful every day

CTA:
`Discover Geekix Life`

Visual:
- A large product-stage composition.
- Use a real product mockup only when an actual product is available.
- Until then, use an original abstract visual system or a clearly conceptual prototype.

### 5.5 Geekix Business feature section

**Purpose:** Explain the commercial division and its value to organizations.

Suggested content:

Section label:
`02 — GEEKIX BUSINESS`

Headline:
**Complex operations deserve thoughtful software.**

Body:
`We build dependable business products that help organizations manage work, connect processes, and make better decisions.`

Optional capability tags:
- Business management
- Workflow systems
- Connected operations

CTA:
`Discover Geekix Business`

Visual:
- A structured product composition with modular blocks and system diagrams.
- Use real screenshots only for genuine products.
- Do not imply that unbuilt products are already available.

### 5.6 Philosophy section

**Purpose:** Explain how Geekix thinks and builds.

Section label:
`THE GEEKIX APPROACH`

Headline:
**Start with people. Understand the problem. Engineer the solution.**

Present three principles:

1. **Understand deeply** — Start with real needs, context, and constraints.
2. **Build thoughtfully** — Favor clarity, reliability, accessibility, and maintainability.
3. **Improve continuously** — Learn from real use and keep making the product better.

Visual:
- Three numbered modules.
- Editorial grid with thin dividers.
- Small motion details that reinforce sequence and progression.

### 5.7 Product showcase / what's being built

**Purpose:** Make the company feel active without overstating product maturity.

Section label:
`IN THE WORKS`

Headline:
**Ideas become products.**

Requirements:
- Support zero, one, or multiple product cards.
- Each card can show product name, division, one-sentence purpose, status, and a link when available.
- Use honest status labels such as `IN DEVELOPMENT`, `COMING SOON`, or `AVAILABLE`.
- If there are no public products at launch, replace the grid with a concise statement about the first products being developed.
- Never display invented customer logos, testimonials, usage numbers, awards, or product claims.

### 5.8 Closing CTA

Headline:
**Have a problem worth solving?**

Body:
`Whether you're exploring a new idea or looking for better ways to run your organization, we'd like to hear from you.`

CTA:
`Start a conversation`

The CTA should open the contact destination or email link once the official contact address is configured.

### 5.9 Footer

Include:
- Geekix wordmark.
- Brand statement.
- Navigation links.
- Life and Business links.
- Contact email (only when confirmed).
- Social links (only when official profiles exist).
- Copyright year generated dynamically.
- Optional small signature: `Built with intent.`

Do not show empty social icons or placeholder contact details.

---

## 6. Interaction and Motion Design

Motion should feel precise, quiet, and intentional—not like a portfolio animation demo.

### Required interactions

- Smooth but accessible anchor scrolling.
- Subtle header state change on scroll.
- Small hover/focus transitions on links and buttons.
- Gentle reveal of sections as they enter the viewport.
- Custom hero graphic with restrained movement.
- Optional subtle movement in division panels.

### Motion rules

- Prefer opacity and transform animations.
- Avoid animating large layout properties.
- Avoid constant movement that competes with reading.
- Respect `prefers-reduced-motion`.
- Provide a static visual fallback.
- Ensure content is visible and usable if JavaScript or animation fails.
- Avoid scroll hijacking, cursor-following effects, and unnecessary loading screens.

Suggested timing:
- Micro-interactions: 150–250 ms.
- Standard transitions: 250–450 ms.
- Section reveals: 400–700 ms, used sparingly.

---

## 7. Responsive Requirements

Design mobile-first and test at minimum:

| Viewport | Expected behavior |
|---|---|
| Small mobile: 320–375 px | Single-column layout, readable type, no horizontal overflow |
| Mobile: 390–430 px | Comfortable spacing and clear CTAs |
| Tablet: 768–1024 px | Adapted two-column layouts where appropriate |
| Desktop: 1280–1440 px | Full editorial composition and generous whitespace |
| Wide: 1600 px+ | Content width remains controlled; no excessively stretched text |

Requirements:
- No horizontal scrolling.
- Text must not collide with graphic elements.
- CTA targets should be comfortable for touch.
- Navigation must remain accessible.
- Use responsive images and avoid oversized assets on mobile.

---

## 8. Accessibility and Usability

Target WCAG 2.2 AA where practical.

- Semantic HTML landmarks and heading order.
- Keyboard-accessible navigation and controls.
- Visible focus indicators.
- Sufficient color contrast.
- Descriptive link labels.
- Alt text for meaningful images; decorative visuals use empty alt text.
- Reduced-motion support.
- Do not communicate status through color alone.
- Maintain readable text sizes and line lengths.
- Ensure menus and interactive elements expose appropriate accessible names and states.

---

## 9. Technical Requirements

### Suggested stack

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Motion: Framer Motion or CSS transitions; use only where justified
- Icons: Custom SVGs or a consistent lightweight icon set
- Deployment: Vercel or Geekix's chosen hosting platform

### Implementation principles

- Build reusable components for buttons, navigation, section labels, cards, and layout containers.
- Keep content data separate from presentation where it improves maintainability.
- Use Server Components by default; add Client Components only for interactions that need them.
- Optimize images and fonts.
- Avoid unnecessary dependencies.
- Use CSS variables/design tokens for color, spacing, radius, and typography.
- Ensure the page works without third-party analytics or tracking scripts.
- Add metadata, Open Graph images, favicon, and a web manifest where appropriate.

### Suggested component structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
  favicon.ico

components/
  layout/
    site-header.tsx
    site-footer.tsx
    page-container.tsx
  sections/
    hero-section.tsx
    divisions-section.tsx
    life-section.tsx
    business-section.tsx
    philosophy-section.tsx
    products-section.tsx
    contact-section.tsx
  ui/
    button.tsx
    section-label.tsx
    division-card.tsx
    product-card.tsx

content/
  site-content.ts

public/
  brand/
  images/
```

This is a suggested structure, not a requirement to create a component for every small element.

---

## 10. SEO and Social Sharing

Homepage metadata:

**Title:** Geekix — Technology for Everyone. Solutions for Every Organization.

**Description:** Geekix builds thoughtful digital products for everyday life and dependable software that helps organizations move forward.

Requirements:
- One clear H1.
- Logical H2/H3 structure.
- Descriptive page title and meta description.
- Open Graph and Twitter/X card metadata.
- Canonical URL after the domain is finalized.
- Sitemap and robots configuration.
- Descriptive image alt text.
- Structured data only when it accurately represents the organization.

---

## 11. Performance Requirements

Targets:
- Aim for Core Web Vitals in the “Good” range.
- Avoid large autoplay video backgrounds.
- Optimize images and use modern formats.
- Load only the font weights actually used.
- Keep client-side JavaScript lean.
- Lazy-load below-the-fold media where appropriate.
- Prevent layout shifts by reserving image and media dimensions.

Performance should take priority over decorative animation.

---

## 12. Analytics and Measurement

Analytics are optional for the first release. If enabled, use privacy-conscious measurement and disclose it appropriately.

Suggested events:
- `hero_primary_cta_click`
- `hero_contact_click`
- `life_section_cta_click`
- `business_section_cta_click`
- `product_card_click`
- `contact_cta_click`

Success indicators:
- Visitors understand the two divisions.
- Visitors explore at least one division.
- Qualified business inquiries are generated.
- The page performs well on mobile.
- The brand is remembered as a product company rather than an outsourcing agency.

Do not optimize for vanity metrics alone.

---

## 13. Content and Asset Dependencies

Before launch, confirm:
- Final Geekix logo / wordmark.
- Official domain.
- Official contact email.
- Official social profiles, if any.
- Final division names and descriptions.
- Product names and accurate product statuses.
- Any genuine product screenshots or mockups.
- Favicon and social sharing image.

Until confirmed, use clearly marked internal placeholders in development and do not publish invented details.

---

## 14. Out of Scope for Version 1

- User authentication.
- Product dashboards.
- Payment processing.
- CMS integration, unless content updates become frequent.
- Multilingual content management.
- Blog or news system.
- Customer portal.
- Detailed product documentation.
- Careers application workflow.

The architecture should not prevent these features from being added later.

---

## 15. Acceptance Criteria

The first release is complete when:

1. The page clearly introduces Geekix and its core brand statement.
2. Geekix Life and Geekix Business are explained as two divisions.
3. Each division has a distinct but related visual treatment.
4. All navigation and CTA links work.
5. The design is responsive from 320 px mobile through wide desktop.
6. Keyboard navigation and reduced-motion preferences are supported.
7. No invented testimonials, client logos, metrics, or product availability claims appear.
8. Metadata and social sharing information are configured.
9. Images and fonts are optimized.
10. The page has no major console errors, broken links, or horizontal overflow.
11. The visual identity feels original and does not imitate Apple or Nothing assets.
12. The site remains understandable and attractive when motion is disabled.

---

## 16. Final Creative Direction

The site should feel like a meeting point between:

- The calm confidence and polish of iOS.
- The monochrome, technical, grid-driven visual language associated with Nothing.
- The clarity and credibility of a serious engineering organization.

But the final result must be unmistakably **Geekix**.

A useful design test:

> If the Geekix logo were removed, the layout, graphic language, and typography should still feel like a coherent identity—not an Apple landing page, a Nothing product page, or a generic SaaS template.

**The desired impression:** Minimal at first glance. Distinctive on closer inspection. Human in purpose. Precise in execution.
