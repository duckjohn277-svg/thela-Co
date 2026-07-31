# Thela & Co. — Canvas Design Contract

## Design Direction
**"Modern Tribal Elegance"** — an Awwwards-worthy digital experience bridging ancient Indian Warli tribal art with ultra-modern glossy interactive design. The site grounds itself in earth tones (clay, terracotta, sand) while projecting sophistication through glassmorphism and cinematic scroll-driven storytelling. The visual hook: raw, hand-drawn SVG Warli animations juxtaposed against a spacious architectural layout.

## Reference Sources
- `vendor/open-design/adapter/STATIC_POLICY.md` — static-use boundary compliance
- `vendor/open-design/upstream/design-systems/Architectural-Warm-Minimalism/DESIGN.md` — primary visual baseline
- `vendor/open-design/upstream/design-systems/Architectural-Warm-Minimalism/tokens.css` — sand/bronze/charcoal palette tokens
- `vendor/open-design/upstream/design-systems/Architectural-Warm-Minimalism/components.html` — typography hierarchy and layout rhythm
- `vendor/open-design/upstream/craft/anti-ai-slop.md` — authentic copy, unique visual tension
- User reference screenshot — "glossy and interactive" direction

## Design Tokens

### Colors (Earthen Palette)
| Token | Value | Usage |
|---|---|---|
| `--bg-earth` | `#E8E0D2` | Main background (Sand/Light Beige) |
| `--surface-clay` | `#D27D56` | Secondary surface (Terracotta/Clay) |
| `--accent-burnt` | `#A85D3B` | Primary CTA / interactive |
| `--fg-bronze` | `#433C35` | Primary text (Dark Bronze/Charcoal) |
| `--fg-muted` | `#C3AF9F` | Subtext / labels (Muted Rose/Tan) |
| `--glass-bg` | `rgba(232, 224, 210, 0.6)` | Glassmorphism panels |
| `--deep-earth` | `#2C2520` | Dark mode background |
| `--olive` | `#6B7053` | Accent green tones |
| `--cream` | `#F5F0E8` | Card surfaces, highlights |

### Dark Mode Palette
| Token | Value |
|---|---|
| `--bg-dark` | `#1A1614` |
| `--surface-dark` | `#2C2520` |
| `--fg-dark` | `#E8E0D2` |
| `--accent-dark` | `#D27D56` |

### Typography
- **Display**: `Georgia, 'Times New Roman', serif` — high-contrast elegant headings
- **Body**: `system-ui, -apple-system, 'Segoe UI', sans-serif` — clean utility
- **Scale**: `clamp(3rem, 8vw, 7rem)` hero, `clamp(2rem, 5vw, 4rem)` section titles

### Effects
- `--glass-blur`: `blur(12px)`
- `--glass-border`: `1px solid rgba(67, 60, 53, 0.1)`
- `--radius-interactive`: `8px`
- `--transition-fluid`: `600ms cubic-bezier(0.22, 1, 0.36, 1)`

## Page Structure

1. **Loading Screen** — Black screen → Warli drummer SVG line-draw → logo reveal → dust particles → fade to hero
2. **Navigation** — Sticky glass navbar with earthy tint, animated active indicator, hamburger on mobile
3. **Hero** — Cinematic Warli village background, floating particles, mouse parallax, steam effect, luxury CTA
4. **Story / Journey** — Immersive vertical scroll, Warli dancer travels down through parallax ingredients
5. **Signature Menu** — 3-column glossy glass cards, hover steam/lift/glow, category filters
6. **Gallery** — Asymmetric masonry grid, Warli frame borders, lightbox
7. **Testimonials** — Minimalist full-bleed quotes, terracotta accents
8. **Visit Us** — Split: sepia-toned map + serif hours
9. **Contact** — Luxury form, animated line-labels, Warli running figures, success animation
10. **Footer** — Deep bronze background, animated Warli dance border loop, social icons

## Component Plan

| Component | Description |
|---|---|
| `LoadingOverlay` | GSAP timeline: SVG line-draw drummer, logo reveal, dust particles |
| `GlassNavbar` | Sticky backdrop-blur nav, floating active indicator, mobile drawer |
| `WarliParallaxHero` | Multi-layer SVG parallax hero, mouse-responsive particles, steam |
| `StoryTimeline` | ScrollTrigger SVG path drawing, Warli dancer animation |
| `SignatureCard` | Glass card with backdrop-filter, CSS particle steam, hover lift/glow |
| `TraditionalDivider` | Animated Warli pattern SVG section divider |
| `MasonryGallery` | Asymmetric grid, hover zoom, lightbox modal |
| `TestimonialCarousel` | Minimal quote cards, terracotta accents |
| `VisitSection` | Split layout: map + hours |
| `ContactForm` | Animated labels, validation, success animation |
| `Footer` | Warli dance border, social links |
| `ParticleEngine` | Reusable canvas/dom particle system |
| `ScrollReveal` | HOC/wrapper for scroll-triggered reveals |

## Copy Tone
- **Voice**: Authentic, evocative, premium, rhythmic
- **Headlines**: "The Soul of Indian Street Food", "Handcrafted Heritage", "A Dance of Spices"
- **No**: Generic "Welcome to", filler lorem ipsum, cliché food adjectives

## Responsive Rules
- Mobile-first, fluid `clamp()` typography
- Nav collapses to full-screen glass drawer on mobile
- Gallery: 2-col tablet, 1-col mobile
- Menu: single column on mobile
- Disable heavy parallax/particles for `prefers-reduced-motion`
- Touch-friendly tap targets (min 44px)

## Implementation Notes
- GSAP + ScrollTrigger for scroll animations
- SVG Warli art as inline React components (hand-coded paths)
- `backdrop-filter: blur()` for glassmorphism
- `will-change: transform` on parallax layers
- `stroke-dashoffset` for SVG line-draw animations
- Dark mode via CSS custom properties + `prefers-color-scheme` + toggle
- No Google Fonts — system font stack only
- All images under `public/assets/images/`

## Image Manifest

| Filename | Source | Usage |
|---|---|---|
| `public/assets/images/hero-food.webp` | `imageGenerate:A premium cinematic close-up of steaming Indian street food (Vada Pav) on a handmade clay plate, soft golden morning light, shallow depth of field, earthy terracotta tones, 8k photorealistic` | Hero focal |
| `public/assets/images/spices.webp` | `imageGenerate:Overhead flat lay of colorful Indian spices in terracotta bowls — turmeric, chili, cumin — on dark textured stone surface, warm directional lighting, editorial food photography style` | Story section |
| `public/assets/images/menu-chaat.webp` | `imageGenerate:Artistic high-end photography of Indian Chaat in a handcrafted terracotta bowl, vibrant chutneys, edible flowers garnish, luxury restaurant lighting, dark moody background` | Menu card 1 |
| `public/assets/images/menu-roll.webp` | `imageGenerate:Gourmet Kathi Roll on rustic wooden board, dramatic side lighting casting long shadows, fresh herbs scattered, premium food styling, Michelin-star presentation` | Menu card 2 |
| `public/assets/images/menu-biryani.webp` | `imageGenerate:Steaming clay pot Dum Biryani being opened, aromatic steam rising, saffron strands visible, golden lighting, luxury Indian cuisine photography, fine dining aesthetic` | Menu card 3 |
| `public/assets/images/texture-clay.webp` | `imageGenerate:Close-up macro texture of sun-dried clay wall surface, natural cracks and organic patterns, warm terracotta tones, architectural detail photography` | Background texture overlay |
| `public/assets/images/gallery-1.webp` | `imageGenerate:Warm atmospheric scene of a traditional Indian spice market at golden hour, hanging dried chilies and turmeric roots, shafts of sunlight through wooden rafters, cinematic` | Gallery |
| `public/assets/images/gallery-2.webp` | `imageGenerate:Close-up of weathered hands preparing dough on a wooden surface dusted with flour, shallow depth of field, warm natural light, documentary style food photography` | Gallery |
| `public/assets/images/gallery-3.webp` | `imageGenerate:Beautiful arrangement of traditional Indian copper and brass serving vessels on a textured clay wall shelf, warm candlelight, luxury heritage aesthetic` | Gallery |
| `public/assets/images/gallery-4.webp` | `imageGenerate:Steaming chai being poured from a height into a traditional kulhad clay cup, motion blur on the stream, golden backlight, street food poetry, cinematic` | Gallery |
| `public/assets/images/gallery-5.webp` | `imageGenerate:Traditional Warli art painted on a mud wall surface, natural pigments, documentary photography, shallow depth of field, warm afternoon light, Indian heritage` | Gallery |
| `public/assets/images/gallery-6.webp` | `imageGenerate:Fresh vegetables and herbs on a weathered wooden cart at a village market, soft morning mist, golden hour light, cinematic documentary style, rural India` | Gallery |

## Risks / Open Questions
- Warli art SVGs will be hand-coded as inline React components — no external assets needed
- GSAP used with standard free features (ScrollTrigger is free tier)
- All images via AI generation (user must approve before generating)
- Dark mode toggle included in nav
