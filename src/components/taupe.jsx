/**
 * Taupe Portfolio design-system components, ported from the design project's
 * components/bundle.js to ESM + JSX. Class names and markup match the system's
 * bundle.css (src/styles/components.css) exactly. React Router awareness is
 * added via a `to` prop that renders a client-side <Link>.
 */
import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';

export const cx = (...a) => a.filter(Boolean).join(' ');

const STATUS_TEXT = {
  available: 'Available',
  sold: 'Sold',
  private: 'Private collection',
  'on-view': 'On view',
};
const statusText = (s) => (s ? STATUS_TEXT[s] || s : null);

/** Renders a react-router Link (`to`), an anchor (`href`), or a button. */
function Clickable({ to, href, className, children, ...rest }) {
  if (to) return <Link to={to} className={className} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={className} {...rest}>{children}</a>;
  return <button type="button" className={className} {...rest}>{children}</button>;
}

/* ---------- Button ---------- */
export function Button({ variant = 'primary', to, href, type, disabled, onClick, className, children }) {
  const cls = cx('tp-btn', 'tp-btn--' + variant, className);
  if (to) return <Link to={to} className={cls} onClick={onClick}>{children}</Link>;
  if (href) return <a className={cls} href={href} onClick={onClick}>{children}</a>;
  return (
    <button className={cls} type={type || 'button'} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

/* ---------- FilterChips ---------- */
export const DEFAULT_CATEGORIES = ['All', 'Quilts', 'Paintings', 'Other'];

export function FilterChips({ options = DEFAULT_CATEGORIES, value, onChange, counts, label }) {
  return (
    <div className="tp-chips" role="group" aria-label={label || 'Filter by medium'}>
      {options.map((o) => {
        const selected = o === value;
        return (
          <button
            key={o}
            type="button"
            className={cx('tp-chip', selected && 'is-selected')}
            aria-pressed={selected}
            onClick={() => onChange && onChange(o)}
          >
            {o}
            {counts && counts[o] != null ? <span className="tp-chip__count">{counts[o]}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- ArtworkCard ---------- */
export function ArtworkCard({ work, variant, matRatio, to, href, onClick, showCategory = true }) {
  const w = work || {};
  const meta = [w.materials, w.dimensions, w.year].filter(Boolean).join(' · ');
  const eyebrow = showCategory && w.category;

  if (variant === 'full') {
    return (
      <Clickable
        to={to}
        href={href}
        onClick={onClick}
        className="tp-card tp-card--full"
        tabIndex={to || href ? undefined : 0}
        aria-label={w.title + (meta ? ', ' + meta : '')}
      >
        {w.image ? (
          <img className="tp-card__img" src={w.image} alt={w.alt || w.title} loading="lazy" />
        ) : (
          <div className="tp-card__mat" style={{ aspectRatio: '4 / 5' }}>
            <div className="tp-card__empty">Image to come</div>
          </div>
        )}
        <div className="tp-card__overlay" aria-hidden="true">
          <div className="tp-card__fade" />
          <div className="tp-card__caption">
            {eyebrow ? <div className="tp-card__eyebrow">{w.category}</div> : null}
            <div className="tp-card__title">{w.title}</div>
            {meta ? <p className="tp-card__meta">{meta}</p> : null}
            {w.status ? <p className={cx('tp-status', 'tp-status--' + w.status)}>{statusText(w.status)}</p> : null}
          </div>
        </div>
      </Clickable>
    );
  }

  return (
    <Clickable to={to} href={href} onClick={onClick} className="tp-card">
      <div className="tp-card__mat" style={{ aspectRatio: String(matRatio || '4 / 5') }}>
        {w.image ? (
          <img className="tp-card__img" src={w.image} alt={w.alt || w.title} loading="lazy" />
        ) : (
          <div className="tp-card__empty">Image to come</div>
        )}
      </div>
      <div className="tp-card__body">
        {eyebrow ? <div className="tp-card__eyebrow">{w.category}</div> : null}
        <h3 className="tp-card__title">{w.title}</h3>
        {meta ? <p className="tp-card__meta">{meta}</p> : null}
        {w.status ? <p className={cx('tp-status', 'tp-status--' + w.status)}>{statusText(w.status)}</p> : null}
      </div>
    </Clickable>
  );
}

/* ---------- ArtworkGrid ---------- */
export function ArtworkGrid({
  works = [],
  categories = DEFAULT_CATEGORIES,
  filter,
  onFilterChange,
  showFilter = true,
  cardVariant,
  showCounts,
  showCategory = true,
  columns = 3,
  linkFor,
  onSelect,
}) {
  const active = filter != null ? filter : categories[0];

  let counts = null;
  if (showFilter && showCounts) {
    counts = {};
    categories.forEach((c) => {
      counts[c] = c === categories[0] ? works.length : works.filter((w) => w.category === c).length;
    });
  }

  const shown = active === categories[0] ? works : works.filter((w) => w.category === active);

  const gridStyle =
    cardVariant === 'full'
      ? { columnCount: columns }
      : { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` };

  return (
    <section className="tp-grid-wrap">
      {showFilter ? (
        <FilterChips
          options={categories}
          value={active}
          onChange={onFilterChange}
          counts={counts}
        />
      ) : null}
      <div className={cx('tp-grid', cardVariant === 'full' && 'tp-grid--full')} style={gridStyle}>
        {shown.map((w, i) => (
          <ArtworkCard
            key={w.id || i}
            work={w}
            variant={cardVariant}
            showCategory={showCategory}
            to={linkFor ? linkFor(w) : undefined}
            onClick={onSelect ? () => onSelect(w) : undefined}
          />
        ))}
      </div>
      {shown.length === 0 ? <p className="tp-grid__empty">No works in this category yet.</p> : null}
    </section>
  );
}

/* ---------- ArtworkDetail ---------- */
export function ArtworkDetail({ work = {}, actions, inquireTo = '/contact', showCategory = true }) {
  const views = [{ src: work.image, label: 'Full view', alt: work.alt || work.title }].concat(work.details || []);
  const [idx, setIdx] = useState(0);
  const current = views[idx] || views[0];

  const rows = [
    ['Medium', work.materials],
    ['Size', work.dimensions],
    ['Year', work.year],
    ['Status', statusText(work.status)],
  ].filter((r) => r[1]);

  return (
    <article className="tp-detail">
      <div className="tp-detail__media">
        <div className="tp-detail__stage">
          {current && current.src ? (
            <img src={current.src} alt={current.alt || current.label} />
          ) : (
            <div className="tp-card__empty">Image to come</div>
          )}
        </div>
        {views.length > 1 ? (
          <div className="tp-detail__thumbs" role="tablist" aria-label="Views">
            {views.map((v, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === idx}
                className={cx('tp-thumb', i === idx && 'is-active')}
                onClick={() => setIdx(i)}
              >
                <img src={v.src} alt="" />
                <span className="tp-thumb__label">{v.label || 'Detail ' + i}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="tp-detail__text">
        {showCategory && work.category ? <div className="tp-card__eyebrow">{work.category}</div> : null}
        <h1 className="tp-detail__title">{work.title}</h1>
        {rows.length ? (
          <dl className="tp-detail__facts">
            {rows.map((r) => (
              <Fragment key={r[0]}>
                <dt>{r[0]}</dt>
                <dd>{r[1]}</dd>
              </Fragment>
            ))}
          </dl>
        ) : null}
        {work.description ? <p className="tp-detail__desc">{work.description}</p> : null}
        {actions || (work.status === 'available' ? <Button to={inquireTo}>Inquire about this work</Button> : null)}
      </div>
    </article>
  );
}
