import { ArtworkGrid } from '../components/taupe.jsx';
import { collections, linkFor } from '../data/index.js';

export default function Gallery({ medium }) {
  const col = collections[medium];
  if (!col) return null;

  return (
    <>
      <header className="page-head">
        <p className="page-head__eyebrow">Selected Works</p>
        <h1 className="page-title">{col.label}</h1>
        <p className="page-lead">{col.lead}</p>
      </header>

      <ArtworkGrid
        works={col.data}
        showFilter={false}
        showCategory={false}
        columns={3}
        linkFor={linkFor(medium)}
      />
    </>
  );
}
