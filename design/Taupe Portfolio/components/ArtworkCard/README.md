# ArtworkCard

A single work in a grid: the whole image contained on a `surface` mat, then category eyebrow, italic title, a caption line (*materials · size · year*) and status.

- **Never crop artwork.** The image is `object-fit: contain`, so a square quilt, a tall painting and a wide drawing sit side by side on equal mats. Change the mat with `matRatio` (e.g. `"1 / 1"` for an all-quilt page) rather than cropping.
- Quilts: list piecing and quilting method in `materials` ("Hand-pieced cotton, hand-quilted") and give size in inches if that's how the quilt world will read it (72 × 72 in). Paintings: medium on support ("Oil on linen"), cm or in — pick one unit site-wide per medium.
- Status: `available` shows in `clay`; `sold`, `private` (Private collection) and `on-view` in `muted`. Always words, never just a dot.
- **Full-art variant** (`variant="full"`): the work alone, edge to edge at its natural ratio, no mat and no text. On desktop the category, title, caption and status fade in on hover on a solid `umber` panel at the bottom that always covers every line of text, with a smooth eased fade (up to 176px, or 45% of the card) above it to clear, so most of the work stays visible — or keyboard focus (`canvas`/`surface` text, ≥7:1). On touch devices — anything without a hover-capable pointer — the text sits below the image as in the default card, so nothing is hidden on phones. Use it for image-led home pages and series pages; keep the default card where visitors compare prices or availability.
- Consumer provides: a `work` object and `href` or `onClick`. Supply `alt` text that describes the piece, not "image of quilt".
