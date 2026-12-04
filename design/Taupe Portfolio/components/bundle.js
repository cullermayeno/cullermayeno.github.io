/* @ds-bundle: {"format":4,"namespace":"TaupePortfolio","components":[{"name":"Button"},{"name":"NavBar"},{"name":"FilterChips"},{"name":"ArtworkCard"},{"name":"ArtworkGrid"},{"name":"ArtworkDetail"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(' ');
  }

  /* ---------- Button ---------- */
  function Button(props) {
    var variant = props.variant || 'primary';
    var Tag = props.href ? 'a' : 'button';
    return h(Tag, {
      className: cx('tp-btn', 'tp-btn--' + variant, props.className),
      href: props.href,
      type: props.href ? undefined : (props.type || 'button'),
      disabled: props.disabled,
      onClick: props.onClick
    }, props.children);
  }

  /* ---------- NavBar ---------- */
  function NavBar(props) {
    var links = props.links || [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' }
    ];
    return h('header', { className: 'tp-nav' },
      h('a', { className: 'tp-nav__name', href: props.homeHref || '#' }, props.artistName || 'Artist Name'),
      h('nav', { className: 'tp-nav__links', 'aria-label': 'Main' },
        links.map(function (l) {
          var active = l.label === props.active;
          return h('a', {
            key: l.label,
            href: l.href,
            className: cx('tp-nav__link', active && 'is-active'),
            'aria-current': active ? 'page' : undefined
          }, l.label);
        })
      )
    );
  }

  /* ---------- FilterChips ---------- */
  var DEFAULT_CATEGORIES = ['All', 'Quilts', 'Paintings', 'Other'];

  function FilterChips(props) {
    var options = props.options || DEFAULT_CATEGORIES;
    return h('div', { className: 'tp-chips', role: 'group', 'aria-label': props.label || 'Filter by medium' },
      options.map(function (o) {
        var selected = o === props.value;
        return h('button', {
          key: o,
          type: 'button',
          className: cx('tp-chip', selected && 'is-selected'),
          'aria-pressed': selected,
          onClick: function () { props.onChange && props.onChange(o); }
        }, o, props.counts && props.counts[o] != null ? h('span', { className: 'tp-chip__count' }, props.counts[o]) : null);
      })
    );
  }

  /* ---------- ArtworkCard ---------- */
  function statusText(s) {
    if (!s) return null;
    return { available: 'Available', sold: 'Sold', private: 'Private collection', 'on-view': 'On view' }[s] || s;
  }

  function ArtworkCard(props) {
    var w = props.work || props;
    var meta = [w.materials, w.dimensions, w.year].filter(Boolean).join(' · ');
    var Tag = props.href ? 'a' : 'article';
    if (props.variant === 'full') {
      return h(Tag, {
        className: 'tp-card tp-card--full', href: props.href, onClick: props.onClick,
        tabIndex: props.href ? undefined : 0, 'aria-label': w.title + (meta ? ', ' + meta : '')
      },
        w.image
          ? h('img', { className: 'tp-card__img', src: w.image, alt: w.alt || w.title, loading: 'lazy' })
          : h('div', { className: 'tp-card__mat', style: { aspectRatio: '4 / 5' } }, h('div', { className: 'tp-card__empty' }, 'Image to come')),
        h('div', { className: 'tp-card__overlay', 'aria-hidden': 'true' },
          h('div', { className: 'tp-card__fade' }),
          h('div', { className: 'tp-card__caption' },
            w.category ? h('div', { className: 'tp-card__eyebrow' }, w.category) : null,
            h('div', { className: 'tp-card__title' }, w.title),
            meta ? h('p', { className: 'tp-card__meta' }, meta) : null,
            w.status ? h('p', { className: cx('tp-status', 'tp-status--' + w.status) }, statusText(w.status)) : null
          )
        )
      );
    }
    return h(Tag, { className: 'tp-card', href: props.href, onClick: props.onClick },
      h('div', { className: 'tp-card__mat', style: { aspectRatio: String(props.matRatio || '4 / 5') } },
        w.image
          ? h('img', { className: 'tp-card__img', src: w.image, alt: w.alt || w.title, loading: 'lazy' })
          : h('div', { className: 'tp-card__empty' }, 'Image to come')
      ),
      h('div', { className: 'tp-card__body' },
        w.category ? h('div', { className: 'tp-card__eyebrow' }, w.category) : null,
        h('h3', { className: 'tp-card__title' }, w.title),
        meta ? h('p', { className: 'tp-card__meta' }, meta) : null,
        w.status ? h('p', { className: cx('tp-status', 'tp-status--' + w.status) }, statusText(w.status)) : null
      )
    );
  }

  /* ---------- ArtworkGrid ---------- */
  function ArtworkGrid(props) {
    var works = props.works || [];
    var cats = props.categories || DEFAULT_CATEGORIES;
    var st = React.useState(props.initialFilter || cats[0]);
    var filter = props.filter != null ? props.filter : st[0];
    function setFilter(v) { st[1](v); props.onFilterChange && props.onFilterChange(v); }
    var counts = {};
    cats.forEach(function (c) {
      counts[c] = c === cats[0] ? works.length : works.filter(function (w) { return w.category === c; }).length;
    });
    var shown = filter === cats[0] ? works : works.filter(function (w) { return w.category === filter; });
    return h('section', { className: 'tp-grid-wrap' },
      props.showFilter === false ? null : h(FilterChips, { options: cats, value: filter, onChange: setFilter, counts: props.showCounts ? counts : null }),
      h('div', {
        className: cx('tp-grid', props.cardVariant === 'full' && 'tp-grid--full'),
        style: props.cardVariant === 'full'
          ? { columnCount: props.columns || 3 }
          : { gridTemplateColumns: 'repeat(' + (props.columns || 3) + ', minmax(0, 1fr))' }
      },
        shown.map(function (w, i) {
          return h(ArtworkCard, { key: w.id || i, work: w, variant: props.cardVariant, href: w.href, onClick: props.onSelect ? function (e) { e.preventDefault(); props.onSelect(w); } : undefined });
        })
      ),
      shown.length === 0 ? h('p', { className: 'tp-grid__empty' }, 'No works in this category yet.') : null
    );
  }

  /* ---------- ArtworkDetail ---------- */
  function ArtworkDetail(props) {
    var w = props.work || {};
    var views = [{ src: w.image, label: 'Full view', alt: w.alt || w.title }].concat(w.details || []);
    var st = React.useState(0);
    var current = views[st[0]] || views[0];
    var rows = [
      ['Medium', w.materials],
      ['Size', w.dimensions],
      ['Year', w.year],
      ['Status', statusText(w.status)]
    ].filter(function (r) { return r[1]; });
    return h('article', { className: 'tp-detail' },
      h('div', { className: 'tp-detail__media' },
        h('div', { className: 'tp-detail__stage' },
          current && current.src ? h('img', { src: current.src, alt: current.alt || current.label }) : h('div', { className: 'tp-card__empty' }, 'Image to come')
        ),
        views.length > 1 ? h('div', { className: 'tp-detail__thumbs', role: 'tablist', 'aria-label': 'Views' },
          views.map(function (v, i) {
            return h('button', {
              key: i, type: 'button', role: 'tab',
              'aria-selected': i === st[0],
              className: cx('tp-thumb', i === st[0] && 'is-active'),
              onClick: function () { st[1](i); }
            },
              h('img', { src: v.src, alt: '' }),
              h('span', { className: 'tp-thumb__label' }, v.label || ('Detail ' + i))
            );
          })
        ) : null
      ),
      h('div', { className: 'tp-detail__text' },
        w.category ? h('div', { className: 'tp-card__eyebrow' }, w.category) : null,
        h('h1', { className: 'tp-detail__title' }, w.title),
        h('dl', { className: 'tp-detail__facts' },
          rows.map(function (r) {
            return h(React.Fragment, { key: r[0] }, h('dt', null, r[0]), h('dd', null, r[1]));
          })
        ),
        w.description ? h('p', { className: 'tp-detail__desc' }, w.description) : null,
        props.actions || (w.status === 'available' ? h(Button, { href: props.inquireHref || '#contact' }, 'Inquire about this work') : null)
      )
    );
  }

  /* ---------- sample art (previews & prototypes only) ---------- */
  function svgUri(w, hgt, body) {
    return 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + hgt + '" width="' + w + '" height="' + hgt + '">' + body + '</svg>');
  }
  function sampleArt(kind, seed) {
    seed = seed || 1;
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var pal = ['#a39382', '#8a4d35', '#e7e0d6', '#4a4038', '#c9b8a3', '#6a5f55', '#d9a48a'];
    var out = '';
    if (kind === 'quilt' || kind === 'quilt-detail') {
      var n = kind === 'quilt' ? 6 : 3, s = 600 / n;
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
        var a = pal[Math.floor(rnd() * pal.length)], b = pal[Math.floor(rnd() * pal.length)];
        var X = x * s, Y = y * s;
        out += '<rect x="' + X + '" y="' + Y + '" width="' + s + '" height="' + s + '" fill="' + a + '"/>';
        out += rnd() > .5
          ? '<path d="M' + X + ' ' + Y + 'L' + (X + s) + ' ' + Y + 'L' + X + ' ' + (Y + s) + 'Z" fill="' + b + '"/>'
          : '<path d="M' + (X + s) + ' ' + Y + 'L' + (X + s) + ' ' + (Y + s) + 'L' + X + ' ' + (Y + s) + 'Z" fill="' + b + '"/>';
      }
      var gap = kind === 'quilt' ? 12 : 8;
      for (var i = gap; i < 600; i += gap) out += '<line x1="0" y1="' + i + '" x2="600" y2="' + i + '" stroke="#f4f0eb" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4 4"/>';
      return svgUri(600, 600, out);
    }
    if (kind === 'painting' || kind === 'painting-detail') {
      out = '<rect width="600" height="750" fill="#e7e0d6"/>';
      for (var j = 0; j < (kind === 'painting' ? 9 : 18); j++) {
        out += '<rect x="' + Math.floor(rnd() * 420) + '" y="' + Math.floor(rnd() * 600) + '" width="' + (80 + Math.floor(rnd() * 260)) + '" height="' + (40 + Math.floor(rnd() * 200)) + '" fill="' + pal[Math.floor(rnd() * pal.length)] + '" opacity="' + (0.55 + rnd() * .4).toFixed(2) + '"/>';
      }
      return svgUri(600, 750, out);
    }
    out = '<rect width="800" height="560" fill="#f4f0eb"/>';
    for (var k = 0; k < 7; k++) out += '<circle cx="' + Math.floor(100 + rnd() * 600) + '" cy="' + Math.floor(80 + rnd() * 400) + '" r="' + Math.floor(30 + rnd() * 120) + '" fill="none" stroke="' + pal[Math.floor(rnd() * pal.length)] + '" stroke-width="' + (2 + Math.floor(rnd() * 10)) + '"/>';
    return svgUri(800, 560, out);
  }

  window.TaupePortfolio = {
    Button: Button,
    NavBar: NavBar,
    FilterChips: FilterChips,
    ArtworkCard: ArtworkCard,
    ArtworkGrid: ArtworkGrid,
    ArtworkDetail: ArtworkDetail,
    sampleArt: sampleArt
  };
})();
