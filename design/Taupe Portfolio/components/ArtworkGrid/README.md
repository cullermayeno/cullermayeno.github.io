# ArtworkGrid

The portfolio index: FilterChips above a 3-column grid of ArtworkCards (2 columns under 720px), filtered by `category`.

- Gutter is `space-4` horizontally and `space-8` between rows so captions breathe.
- Order works newest first within the grid; don't sort by medium — the filter does that.
- Turn on `showCounts` when a category is small, so visitors know "Other (3)" before clicking.
- `cardVariant="full"` shows image-only cards in a masonry column layout (same `space-4` gutter) so square quilts and tall paintings keep their natural shapes; details appear on hover on desktop and below each image on touch devices.
- Consumer provides: `works` (each with a `category` matching one of `categories`), optionally `onSelect` to open a detail view or `href` on each work.
