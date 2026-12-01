# Bhangra AI — Design System & Architecture Specification

**Theme:** Athletic Editorial / Bol Dynamics  
**Visual Direction:** High-performance sports technology meets rhythmic Punjabi folk dance heritage. Purposefully avoiding generic SaaS tropes, rainbow gradients, and stereotypical kitsch in favor of editorial precision, mono-spaced timing telemetry, and intense kinetic focus.

---

## 1. Brand Identity & Principles

### Design Principles

1. **Athletic Editorialism**: Prioritize deep contrast, clean lines, and crisp informational hierarchy akin to elite sports telemetry tools (Trackman, Hudl, Catapult).
2. **Rhythmic Synchrony**: Layouts and visual structures reflect musical counts (4-count, 8-count, 16-count phrases) and the polyrhythms of the Dhol.
3. **Restraint Over Kitsch**: Zero decorative clip-art or clichéd ornaments. Culture is honored through exact choreography terminology (Chaal, Dhamaal, Jhummar, Mirza, Saap, Khunda, Kato) and performance-focused typography.
4. **Data-Dense Yet Legible**: Dense HUD overlays, skeleton pose telemetry, and millisecond timing offsets balanced with generous dark breathing room.

---

## 2. Color System & Roles

### Base Surface & Atmosphere

- **Canvas / Surface Ground**: `#121316` — Deep obsidian charcoal ground.
- **Surface Container Lowest**: `#0d0e11` — Deep background for HUD viewports & video players.
- **Surface Container Low**: `#1b1b1f` — Base card surfaces, inactive lists.
- **Surface Container**: `#222328` — Standard interactive card containers.
- **Surface Container High**: `#2b2d34` — Hover states, elevated modal sheets, secondary chips.
- **Surface Container Highest**: `#363841` — Interactive borders, active segment pills.

### Accent & Kinetic Highlights

- **Primary Kinetic Accent (Kesari Amber / Saffron)**: `#f58220` — High-visibility energy accent inspired by Punjabi saffron textiles and athletic intensity.
- **Primary Glow / Alpha**: `rgba(245, 130, 32, 0.16)` — Subtle halos on active beat indicators.
- **Secondary Flame / Warning**: `#ff5722` — Desynchronization alerts, timing drift flags (>50ms).
- **Synchronized Emerald (Success)**: `#10b981` — 100% pose lock, on-beat cadence, verified passes.
- **Dhol Pulse Teal (Sub-accent)**: `#06b6d4` — Audio transients, tempo waveforms, multicam sync lines.

### Text & Telemetry Contrast

- **Text Primary**: `#f3f4f6` — 95% opacity high-contrast text.
- **Text Secondary**: `#9ca3af` — Metadata labels, dancer positions, timestamps.
- **Text Muted / Ghost**: `#6b7280` — Micro telemetry, grid markers.
- **Border Subtle**: `rgba(255, 255, 255, 0.08)` — Hairline dividers (0.5px - 1px).
- **Border Prominent**: `rgba(255, 255, 255, 0.16)` — Active card containers.

---

## 3. Typography Hierarchy

### Font Families

- **Display & Headings**: `Clash Display`, sans-serif (Weights: 500, 600, 700) — High-contrast, razor-sharp junctions, aggressive athletic posture and competitive dance energy.
- **Body & Interface**: `Plus Jakarta Sans` (Weights: 400, 500, 600, 700) — Modern geometric sans with high-density UI clarity at small sizes.
- **Telemetry & Beat Counters**: `Geist Mono` (Weights: 400, 500, 600, 700) — Tabular, fixed-width mechanical precision for jitter-free live count tracking (`01:24.4`, `168 BPM`, `COUNT 4.7`).

### Type Scale

- **Display Hero (Set / Routine Names)**: `28px - 32px` | Line-height: `1.15` | Tracking: `-0.02em` | Weight: `700`
- **Section Heading (Screen Titles)**: `20px - 22px` | Line-height: `1.25` | Tracking: `-0.01em` | Weight: `600`
- **Card Title / Movement Name**: `16px - 17px` | Line-height: `1.3` | Tracking: `0` | Weight: `600`
- **Body Regular**: `14px` | Line-height: `1.5` | Weight: `400`
- **Caption / HUD Micro**: `11px - 12px` | Line-height: `1.4` | Tracking: `0.06em` | Text-transform: `uppercase` | Weight: `600`

---

## 4. Spacing, Elevation & Shape

### Spacing Scale

- `2xs`: `4px`
- `xs`: `8px`
- `sm`: `12px`
- `md`: `16px`
- `lg`: `20px`
- `xl`: `24px`
- `2xl`: `32px`

### Corner Radii

- `rounded-badge`: `4px` — Beat pills, micro HUD flags.
- `rounded-subtle`: `8px` — Action buttons, small inputs.
- `rounded-card`: `12px` — Rehearsal cards, video containers, drawers.
- `rounded-pill`: `9999px` — Playhead indicators, active phase filters.

### Shadows & Depth

- **HUD Glass**: `background: rgba(18, 19, 22, 0.85); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.08);`
- **Card Elevation**: `box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.5);`
- **Active Accent Glow**: `box-shadow: 0 0 16px rgba(245, 130, 32, 0.35);`

---

## 5. Domain Component Patterns

1. **8-Count Scrubber Bar**: Segmented 8-column visualizer representing the foundational Bhangra 8-count pulse with active sub-beat playhead ticks.
2. **Pose Telemetry HUD**: Dark semi-transparent video overlay detailing joint angles (e.g. knee flexion target: 90° vs 112°) with late/early millisecond warnings.
3. **Choreography Card**: Discrete 8-count movement block containing move name, prop requirement (Saap/Khunda/Kato), limb instructions, sync confidence score, and drill rehearsal actions.
