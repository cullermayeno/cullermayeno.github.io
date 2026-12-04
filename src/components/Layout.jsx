import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { collections } from '../data/index.js';
import { cx } from './taupe.jsx';

const ARTIST = 'Sara Mayeno';

// Same top-level items as the original site; medium pages come from the config,
// so adding a medium adds its nav item automatically.
const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Bio', to: '/bio' },
  ...Object.entries(collections).map(([medium, col]) => ({ label: col.label, to: `/${medium}` })),
  { label: 'Events', to: '/events' },
  { label: 'Contact', to: '/contact' },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <div className="site">
      <ScrollToTop />
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="tp-nav__name" to="/">
            {ARTIST}
          </Link>
          <nav className="tp-nav__links" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => cx('tp-nav__link', isActive && 'is-active')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="site__main page">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer__inner page">
          <span className="footer__name">{ARTIST}</span>
          <span className="footer__meta">
            © 2004–{new Date().getFullYear()} {ARTIST} ·{' '}
            <a href="mailto:smayeno@yahoo.com">smayeno@yahoo.com</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
