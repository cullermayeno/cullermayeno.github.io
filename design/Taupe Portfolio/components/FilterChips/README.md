# FilterChips

Pill-shaped toggles for filtering the portfolio by medium — by default **All · Quilts · Paintings · Other**.

- The first option always means "show everything". Keep the order fixed so visitors learn it.
- "Other" collects works on paper, textiles that aren't quilts, sculpture and installation; rename it (e.g. "Works on paper") once a category has enough pieces to stand alone.
- Selected chip: `taupe` fill with `ink` text (4.8:1) plus `aria-pressed` — selection is never shown by colour alone.
- Consumer provides: `value`, `onChange`, optionally `options` and `counts`.
