import { Link, useParams } from 'react-router-dom';
import { ArtworkDetail } from '../components/taupe.jsx';
import { collections, findWork } from '../data/index.js';

export default function WorkDetail({ medium }) {
  const { id } = useParams();
  const col = collections[medium];
  const work = findWork(medium, id);
  const backLabel = col ? col.label.toLowerCase() : 'gallery';

  return (
    <>
      <Link className="backlink" to={`/${medium}`}>
        ← Back to {backLabel}
      </Link>
      {work ? (
        <ArtworkDetail work={work} inquireTo="/contact" showCategory={false} />
      ) : (
        <header className="page-head">
          <h1 className="page-title">Work not found</h1>
          <p className="page-lead">This piece may have moved. Browse the full gallery instead.</p>
        </header>
      )}
    </>
  );
}
