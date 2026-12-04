# ArtworkDetail

The single-work page: the full image large on a `surface` stage with a strip of close-up views, beside the title, a facts table (Medium, Size, Year, Status), a description and, for available works, an inquiry button.

- **Close-ups matter most for quilts and textured paintings** — stitching, fabric, the reverse side, brushwork, an installed view. Add them as `details` with short labels ("Hand quilting", "Reverse", "Installed"). The first thumbnail is always the full view.
- Keep descriptions to one or two short paragraphs in the artist's voice.
- The inquiry button only appears when `status` is `available`; pass `actions` to replace it (e.g. a secondary "View series" link).
- Consumer provides: a `work` with `image`, optional `details`, and `inquireHref`.
