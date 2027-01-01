# PortForge — Design System

Professional white & blue engineering workspace. No gradients-as-decoration, no glassmorphism, no generic AI-dashboard look.

## Tokens (tailwind.config.ts + app/globals.css)
| Token | Value | Use |
|---|---|---|
| Primary blue | `#1769E0` | CTAs, links, focus |
| Deep blue | `#104DA8` | hover, headings accents |
| Light blue | `#EAF3FF` | selected states, badges |
| Background | `#F5F8FC` | app canvas |
| Surface | `#FFFFFF` | cards, panels |
| Text | `#14243A` | primary text |
| Secondary text | `#62738A` | muted text |
| Border | `#DCE5F0` | dividers, inputs |
| Success | `#159B72` | verified/ready states |

Typography: Inter (UI), Geist Mono fallback stack for code/mono. Consistent 4px-based spacing, 12–16px radii, subtle shadows only on floating surfaces.

## Rules
- Every screen implements loading, empty, error and success states — no dead buttons, no fake data.
- Evidence kinds are colour-coded (verified = emerald tint, interpretation = amber tint) with visible source + confidence.
- Accessible: labelled controls, `:focus-visible` rings, semantic landmarks, sufficient contrast on white/blue.
- Fully responsive: sidebar collapses to a top bar with horizontal nav on mobile.
