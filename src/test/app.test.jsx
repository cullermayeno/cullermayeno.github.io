import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import paintings from '../data/paintings.json';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  window.scrollTo = () => {};
});

describe('navigation + routing', () => {
  it('renders the home hero with all nav items', () => {
    renderAt('/');
    // The artist name lives in the nav (brand link), not as a hero heading.
    expect(screen.getByRole('link', { name: 'Sara Mayeno' })).toBeInTheDocument();
    expect(screen.getByText(/Original acrylic paintings and hand-made quilts/)).toBeInTheDocument();
    for (const label of ['Home', 'Bio', 'Paintings', 'Quilts', 'Other', 'Events', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    }
  });

  it('does not show a home section for an empty category', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: /Recent paintings/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Recent quilts/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Recent other/i })).not.toBeInTheDocument();
  });

  it('renders the empty Other gallery with its empty-state message', () => {
    renderAt('/other');
    expect(screen.getByRole('heading', { level: 1, name: 'Other' })).toBeInTheDocument();
    expect(screen.getByText(/No works in this category yet/)).toBeInTheDocument();
  });

  it('marks the active nav item', () => {
    renderAt('/paintings');
    expect(screen.getByRole('link', { name: 'Paintings' })).toHaveClass('is-active');
  });

  it('lists every painting on the paintings page', () => {
    renderAt('/paintings');
    expect(screen.getByRole('heading', { level: 1, name: 'Paintings' })).toBeInTheDocument();
    const cards = screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('/paintings/'));
    expect(cards.length).toBe(paintings.length);
  });

  it('shows the detail page for a real work', () => {
    const w = paintings[0];
    renderAt(`/paintings/${w.id}`);
    expect(screen.getByRole('heading', { level: 1, name: w.title })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to paintings/ })).toHaveAttribute('href', '/paintings');
  });

  it('handles an unknown work id gracefully', () => {
    renderAt('/paintings/does-not-exist');
    expect(screen.getByRole('heading', { name: /Work not found/ })).toBeInTheDocument();
  });

  it('renders the Bio content', () => {
    renderAt('/bio');
    expect(screen.getByText(/Raised in a household of artists/)).toBeInTheDocument();
  });

  it('renders the Events placeholder', () => {
    renderAt('/events');
    expect(screen.getByRole('heading', { level: 1, name: 'Events' })).toBeInTheDocument();
    expect(screen.getByText(/No events are scheduled/)).toBeInTheDocument();
  });

  it('renders the Contact email in the page body', () => {
    const { container } = renderAt('/contact');
    // The email appears in the page body and again in the footer; check the body one.
    const main = within(container).getByRole('main');
    expect(within(main).getByRole('link', { name: 'smayeno@yahoo.com' })).toHaveAttribute(
      'href',
      'mailto:smayeno@yahoo.com',
    );
  });

  it('shows a 404 page for unknown routes', () => {
    renderAt('/nonsense');
    expect(screen.getByRole('heading', { name: /Page not found/ })).toBeInTheDocument();
  });
});
