# Button

Text actions in uppercase label type: one clay **primary** per view, hairline **secondary** for alternatives, and **text** for inline links like "Read statement →".

- Primary is for the single action that matters on the page — usually *Inquire about this work* or *Send message*.
- Labels are 1–4 words, verbs first. No icons unless an arrow (→) for a forward link.
- Renders an `<a>` when `href` is set. Focus ring is 2px `clay` with a 2px offset.
- Consumer provides: label text and either `href` or `onClick`.
