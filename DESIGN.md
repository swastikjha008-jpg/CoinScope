---
name: CoinScope
description: See the market clearly.
colors:
  lime: "#C2F970"
  lime-ink: "#18200D"
  lime-hover: "#D8FFA2"
  lilac: "#A99BFA"
  ink-canvas: "#0C0E11"
  ink-surface: "#14171C"
  ink-raised: "#181C22"
  ink-border: "#252932"
  ink-hover: "#22272E"
  ink-text: "#F4F5F7"
  ink-muted: "#A0A7B2"
  paper-canvas: "#F5F6F8"
  paper-surface: "#FFFFFF"
  paper-border: "#DCE0E6"
  paper-text: "#171C23"
  paper-chart: "#477500"
  paper-lilac: "#6652BA"
  gain-dark: "#48DDA7"
  gain-dark-fill: "#17352B"
  gain-light: "#06704F"
  loss-dark: "#FB8585"
  loss-light: "#A23940"
typography:
  display:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(58px, 6.4vw, 94px)"
    fontWeight: 620
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(29px, 3.15vw, 43px)"
    fontWeight: 630
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 630
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "14px"
    lineHeight: 1.5
  quote:
    fontFamily: "Geist Mono, Courier New, monospace"
    fontSize: "clamp(24px, 3vw, 38px)"
    fontWeight: 590
    lineHeight: 1.2
    letterSpacing: "-0.04em"
rounded:
  badge: "5px"
  inset: "8px"
  button: "9px"
  panel: "14px"
spacing:
  featured-gap: "6px"
  mobile-bento-gap: "8px"
  stat-gap: "12px"
  bento-gap: "13px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.lime-ink}"
    rounded: "{rounded.button}"
    padding: "0 17px"
  button-primary-hover:
    backgroundColor: "{colors.lime-hover}"
  button-secondary:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.button}"
    padding: "0 17px"
  button-secondary-hover:
    backgroundColor: "{colors.ink-hover}"
  table-search:
    backgroundColor: "{colors.ink-canvas}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.inset}"
    padding: "0 9px"
  sidebar-link-current:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.inset}"
    padding: "0 11px"
  change-gain:
    backgroundColor: "{colors.gain-dark-fill}"
    textColor: "{colors.gain-dark}"
    rounded: "{rounded.badge}"
    padding: "4px 7px"
  market-card:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.panel}"
    padding: "13px 14px"
  price-panel:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.panel}"
    padding: "15px 16px 12px"
---

# Design System: CoinScope

## Overview

**Creative North Star: "See the market clearly"**

CoinScope pairs an editorial landing page with a compact market workspace. The circular scope mark stays consistent from favicon to navigation. The landing page leads with a wide interactive price preview and optical linework. The workspace gives the selected history the largest span, with concise market context beside it.

**Key Characteristics**

- Circular scope mark and optical linework.
- A wide price preview on the landing page.
- A compact workspace with the selected history in its largest panel.

## Colors

Dark, light and system settings share the lime action color. Dark mode uses an ink canvas, layered graphite surfaces and quiet borders. Light mode uses a pale canvas with white cards. The optical preview retains its dark palette in each theme.

Lime identifies actions and selected series. Charts use deeper green in light mode for contrast. Lilac distinguishes secondary market series, with a deeper counterpart in light mode. Positive and negative changes carry both a sign and color.

## Typography

Geist handles interface and display type. Geist Mono with tabular numerals aligns financial data and times. Tight display and headline tracking gives the landing and workspace clear starting points. Panel headings and body copy keep the workspace compact.

## Layout

The landing wrap is capped at 1260px, with 44px side gutters on wide screens, 28px below 1010px and 18px below 680px. The hero shifts from two columns to one at 680px. In the workspace, a 12-column bento gives the price history eight columns across its first two rows. At 830px the chart spans the full six-column grid and the supporting cards pair beneath it. At 680px the sidebar becomes a top navigation row and the bento gap tightens from 13px to 8px.

## Elevation & Depth

Hairlines and surface tone define workspace cards. The lifted hero preview uses a soft shadow (`0 24px 56px #0a150ca6`). The search dialog uses a deeper shadow (`0 18px 55px #080b12a8`) above its scrim.

## Shapes

Compact rounded rectangles anchor panels, buttons and selection controls. Circular shapes mark the brand, coins and plotted points. Hairline borders stay at 1px. Interactive elements use a 2px focus outline that adapts to the theme.

## Components

- **Buttons and navigation.** Lime fills the primary button. Secondary buttons, icon buttons and the current workspace link use the card surface. Hover adds a surface or accent shift.
- **Search and status.** Table search uses a canvas inset with a focus border. Change badges keep a compact radius and combine sign, tint and directional icon. Source tags use the raised surface and a hairline.
- **Market cards and price history.** Selected range and coin controls use a tinted surface. Coin selection updates the price chart in place. The plotted crosshair and readout move by pointer or arrow key. Motion respects the system preference.

## Do's and Don'ts

### Do

- **Do** keep the selected history in the dominant chart span.
- **Do** pair gain and loss color with a signed value.

### Don't

- **Don't** spread decorative highlights beyond the hero preview and selected dashboard data.
