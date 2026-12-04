import { describe, it, expect, vi } from 'vitest';
import { useState } from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Button, FilterChips, ArtworkCard, ArtworkGrid, ArtworkDetail } from '../components/taupe.jsx';

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

const sampleWork = {
  id: 'w1',
  title: 'Red Beach',
  category: 'Paintings',
  image: 'art/paintings/red-beach.jpg',
  materials: 'Acrylic on canvas',
  dimensions: '40 × 30 in',
  year: '2005',
  description: 'A study in red.',
  status: 'available',
};

describe('Button', () => {
  it('renders a router link when `to` is set', () => {
    wrap(<Button to="/contact">Email</Button>);
    const link = screen.getByRole('link', { name: 'Email' });
    expect(link).toHaveAttribute('href', '/contact');
    expect(link).toHaveClass('tp-btn', 'tp-btn--primary');
  });

  it('renders a native button and fires onClick', () => {
    const onClick = vi.fn();
    wrap(<Button onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByRole('button', { name: 'Go' }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe('FilterChips', () => {
  it('marks the selected option and reports changes', () => {
    const onChange = vi.fn();
    wrap(<FilterChips options={['All', 'Quilts']} value="All" onChange={onChange} />);
    const all = screen.getByRole('button', { name: 'All' });
    expect(all).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Quilts' }));
    expect(onChange).toHaveBeenCalledWith('Quilts');
  });
});

describe('ArtworkCard', () => {
  it('shows title, meta line and status as a link', () => {
    wrap(<ArtworkCard work={sampleWork} to="/paintings/w1" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/paintings/w1');
    expect(within(link).getByText('Red Beach')).toBeInTheDocument();
    expect(within(link).getByText(/Acrylic on canvas · 40 × 30 in · 2005/)).toBeInTheDocument();
    expect(within(link).getByText('Available')).toBeInTheDocument();
    expect(within(link).getByRole('img')).toHaveAttribute('alt', 'Red Beach');
  });

  it('shows the category eyebrow by default but hides it when showCategory is false', () => {
    const { rerender } = wrap(<ArtworkCard work={sampleWork} to="/x" />);
    expect(screen.getByText('Paintings')).toBeInTheDocument();
    rerender(
      <MemoryRouter>
        <ArtworkCard work={sampleWork} to="/x" showCategory={false} />
      </MemoryRouter>,
    );
    expect(screen.queryByText('Paintings')).not.toBeInTheDocument();
    // title still renders
    expect(screen.getByText('Red Beach')).toBeInTheDocument();
  });
});

describe('ArtworkGrid', () => {
  const works = [
    sampleWork,
    { id: 'q1', title: 'Quilt One', category: 'Quilts', image: 'art/quilts/q1.jpg' },
  ];

  it('renders a link per work when linkFor is given', () => {
    wrap(<ArtworkGrid works={works} showFilter={false} linkFor={(w) => `/x/${w.id}`} />);
    expect(screen.getByRole('link', { name: /Red Beach/ })).toHaveAttribute('href', '/x/w1');
    expect(screen.getByRole('link', { name: /Quilt One/ })).toHaveAttribute('href', '/x/q1');
  });

  it('filters by category when a chip is chosen', () => {
    function Harness() {
      const [filter, setFilter] = useState('All');
      return (
        <ArtworkGrid works={works} filter={filter} onFilterChange={setFilter} linkFor={(w) => `/x/${w.id}`} />
      );
    }
    wrap(<Harness />);
    expect(screen.getByRole('link', { name: /Red Beach/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Quilts/ }));
    expect(screen.queryByRole('link', { name: /Red Beach/ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Quilt One/ })).toBeInTheDocument();
  });

  it('shows an empty message when nothing matches', () => {
    wrap(<ArtworkGrid works={[]} showFilter={false} />);
    expect(screen.getByText(/No works in this category yet/)).toBeInTheDocument();
  });
});

describe('ArtworkDetail', () => {
  it('renders title, facts table and an inquire button for available works', () => {
    wrap(<ArtworkDetail work={sampleWork} inquireTo="/contact" />);
    expect(screen.getByRole('heading', { name: 'Red Beach' })).toBeInTheDocument();
    expect(screen.getByText('Medium')).toBeInTheDocument();
    expect(screen.getByText('Acrylic on canvas')).toBeInTheDocument();
    expect(screen.getByText('A study in red.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Inquire about this work/ })).toHaveAttribute('href', '/contact');
  });

  it('omits the inquire button when not available', () => {
    wrap(<ArtworkDetail work={{ ...sampleWork, status: 'sold' }} />);
    expect(screen.queryByRole('link', { name: /Inquire/ })).not.toBeInTheDocument();
    expect(screen.getByText('Sold')).toBeInTheDocument();
  });
});
