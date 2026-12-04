import * as React from 'react';

/** The medium a work belongs to. The site's top-level disciplines. */
export type Category = 'Quilts' | 'Paintings' | 'Other' | string;

/** Sale / location status of a work. */
export type WorkStatus = 'available' | 'sold' | 'private' | 'on-view';

/** A close-up or alternate view of a work (stitching, texture, back of a quilt, installed view). */
export interface WorkView {
  src: string;
  /** Short label under the thumbnail, e.g. "Detail — hand quilting", "Reverse", "Installed". */
  label?: string;
  alt?: string;
}

/** One artwork. */
export interface Work {
  id?: string;
  title: string;
  category?: Category;
  /** Image of the whole work, uncropped. */
  image?: string;
  alt?: string;
  /** e.g. "Hand-pieced cotton, hand-quilted" or "Oil on linen". */
  materials?: string;
  /** e.g. "72 × 84 in" or "120 × 90 cm". */
  dimensions?: string;
  year?: string | number;
  status?: WorkStatus;
  description?: string;
  /** Close-ups and alternate views shown on the detail page. */
  details?: WorkView[];
  href?: string;
}

export interface ButtonProps {
  /** primary: clay fill — one per view. secondary: hairline outline. text: clay link-style. Default primary. */
  variant?: 'primary' | 'secondary' | 'text';
  /** Renders an <a> when set. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  children?: React.ReactNode;
}

export interface NavBarProps {
  /** Shown in the display serif at left. Default "Artist Name". */
  artistName?: string;
  homeHref?: string;
  /** Default Work / About / Contact. */
  links?: { label: string; href: string }[];
  /** Label of the current page's link. */
  active?: string;
}

export interface FilterChipsProps {
  /** Default ["All", "Quilts", "Paintings", "Other"]; the first means "everything". */
  options?: string[];
  value: string;
  onChange?: (value: string) => void;
  /** Optional count per option, shown after the label. */
  counts?: Record<string, number>;
  /** Accessible group label. Default "Filter by medium". */
  label?: string;
}

export interface ArtworkCardProps {
  work: Work;
  /**
   * "default": image on a mat with text below.
   * "full": the artwork alone at its natural ratio, edge to edge; title and caption fade in over an
   * umber scrim on hover or keyboard focus. On touch / no-hover devices the text shows below the image.
   */
  variant?: 'default' | 'full';
  /** Aspect ratio of the mat, CSS form. Default "4 / 5". The image is contained, never cropped. */
  matRatio?: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export interface ArtworkGridProps {
  works: Work[];
  /** Default ["All", "Quilts", "Paintings", "Other"]. */
  categories?: string[];
  initialFilter?: string;
  /** Controlled filter value. */
  filter?: string;
  onFilterChange?: (value: string) => void;
  showFilter?: boolean;
  /** Card style for every work. "full" switches the grid to a masonry column layout so natural ratios fit. Default "default". */
  cardVariant?: 'default' | 'full';
  showCounts?: boolean;
  /** Desktop column count. Default 3; drops to 2 under 720px. */
  columns?: number;
  onSelect?: (work: Work) => void;
}

export interface ArtworkDetailProps {
  work: Work;
  /** Replaces the default "Inquire about this work" button (shown only for available works). */
  actions?: React.ReactNode;
  inquireHref?: string;
}

export declare const Button: React.FC<ButtonProps>;
export declare const NavBar: React.FC<NavBarProps>;
export declare const FilterChips: React.FC<FilterChipsProps>;
export declare const ArtworkCard: React.FC<ArtworkCardProps>;
export declare const ArtworkGrid: React.FC<ArtworkGridProps>;
export declare const ArtworkDetail: React.FC<ArtworkDetailProps>;
/** Placeholder artwork as an SVG data URI — for previews and prototypes only, never on the live site. */
export declare function sampleArt(kind: 'quilt' | 'quilt-detail' | 'painting' | 'painting-detail' | 'other', seed?: number): string;
