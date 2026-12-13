# NIS hover motion

Shared switch: `useHoverMotion()` in `src/lib/hover.ts`. Effects run only when `(hover: hover)` matches, Motion is On, and `prefers-reduced-motion` is not set. Every hover style also has a `:focus-visible` counterpart.

Easing for new hover motion: `cubic-bezier(0.22, 1, 0.36, 1)`.

| Effect | Timing |
| --- | --- |
| Nav lime blob | Spring, stiffness 380, damping 30 |
| Nav and Talk to us text-roll | 300ms |
| Nav pill lift, outline, active dot | 220ms |
| Talk to us lime sweep and icon rotate | 300ms |
| Talk to us press | 200ms, scale 0.97 |
| Talk to us magnetic pull | Follows pointer, max 8px, desktop only |
| Logo lift | 220ms, 2px |
| Logo sheen | 600ms, one pass, 10% white |
| Status dot pulse | 2s loop |
| Motion thumb | Spring |
| Motion toast | Visible 1.5s |
| Contact us icon and lime rule | 400ms |
| Sheet fan | 6–12px, 30ms stagger |
| Sheet parallax | Max 10px |
| Ticker word hover | 220ms |

`NAV_ALIGN` lives on `siteConfig.navAlign`. `"left"` places the tab after the logo. `"center"` keeps the previous centred tab.

To remove the hover layer, set Motion to Off or delete the rules under the hover media queries in `src/app/globals.css`.
