# Taupe Portfolio

A quiet, gallery-wall design system for an artist's portfolio site. The palette is a family of warm taupes with one clay accent, so the artwork is always the most colourful thing on the page. Type pairs an editorial serif (Cormorant Garamond) for names and titles with a plain sans (DM Sans) for everything you read.

> This is a starting system built from a brief ("an art portfolio based on a taupe palette"), not from existing brand files. There is no logo yet: set the artist's name in `display` type until one exists.

## Principles

- **The work is the colour.** Pages are `canvas` with `surface` mats; `taupe` and `umber` appear as large calm fields, never as decoration around a piece. `clay` is reserved for links, the primary action and focus.
- **Wall space, not density.** Use `space-16` (64px) between sections and around featured works. A portfolio grid uses a `space-4` gutter; nothing else gets tighter.
- **Borders, not shadows.** Separate things with a 1px `hairline` rule or a change from `canvas` to `surface`. There are no shadow tokens on purpose.
- **Square edges for art.** Images are always `radius-none`. UI controls use `radius-sm`; only chips use `radius-full`.

## Content & voice

Plain, first-person, unhurried. Titles of works are set in `heading-2` italic; metadata follows the caption pattern *medium · dimensions · year* (`Oil on linen · 120 × 90 cm · 2025`) in `caption`, `muted`. Navigation and buttons are short uppercase `label`s: WORK, ABOUT, CONTACT, VIEW SERIES. No exclamation marks, no emoji.

## Colour

| Token | Use |
| --- | --- |
| `canvas` | Page background |
| `surface` | Mats, cards, panels |
| `hairline` | Rules, frames, input borders |
| `taupe` | Large identity fields, selected chips (ink text on it, 4.8:1) |
| `muted` | Captions and metadata |
| `ink` | Body text and headings |
| `umber` | Footer, feature bands, lightbox chrome (`canvas` text on it) |
| `clay` | Links, primary button, active nav, focus ring |

All text pairs meet 4.5:1: `ink` on `canvas` 12.7:1, `muted` on `canvas` 5.5:1 and on `surface` 4.7:1, `clay` on `canvas` 5.2:1 and on `surface` 5.0:1, `canvas` on `umber` 8.9:1. `taupe` is never used for text.

## Type

- `display` 72/76 Cormorant Garamond 500 — artist name, series hero.
- `heading-1` 44/52 — page titles. `heading-2` 28/36 italic — artwork titles.
- `body` 17/28 DM Sans — statements and bios, max ~70 characters a line.
- `caption` 14/20 — metadata, in `muted`. `label` 12/16, 0.12em tracking, uppercase — nav, chips, buttons.

Both faces are free on Google Fonts; load Cormorant Garamond (500, 500 italic) and DM Sans (400, 500).

## The work: quilts, paintings and other

The portfolio is organised by medium — **Quilts**, **Paintings** and **Other** (works on paper, non-quilt textiles, sculpture, installation). These are the default `FilterChips` options and each work's `category`.

- **Never crop a work.** Quilts are often square or wider than tall, paintings are often tall; every image is contained on a `surface` mat so they sit together evenly.
- **Show the surface.** Quilts and textured paintings get close-up views (stitching, fabric, reverse, brushwork, installed) on the detail page.
- **Caption by medium.** Quilts: *Hand-pieced cotton, hand-quilted · 72 × 72 in · 2025*. Paintings: *Oil on linen · 120 × 90 cm · 2024*. Pick one unit per medium and keep it site-wide.
- **Status in words:** Available (`clay`), Sold, Private collection, On view (`muted`).

## Components

`Button`, `NavBar`, `FilterChips`, `ArtworkCard`, `ArtworkGrid`, `ArtworkDetail` — React 18, exposed as `window.TaupePortfolio`. `sampleArt()` makes placeholder artwork for prototypes only; replace it with real photographs.

## Layout patterns

- **Work grid:** thumbnails on `surface` mats, `space-4` gutter, caption `space-2` below the image.
- **Artwork detail:** image left at its natural ratio on `canvas`, text column right with `heading-2` title, `caption` metadata, `body` description, separated by a `hairline` rule.
- **Buttons:** primary = `clay` fill, `canvas` label text, `radius-sm`; secondary = `hairline` 1px border, `ink` label. Focus ring: 2px `clay`, 2px offset.

## Iconography

Minimal: thin 1.5px line icons in `ink` (arrow, close, menu, expand) only where a word won't fit. No filled or coloured icons.
