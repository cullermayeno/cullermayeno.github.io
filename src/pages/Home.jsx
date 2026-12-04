import { Button, ArtworkGrid } from '../components/taupe.jsx';
import { collections, mediums, linkFor } from '../data/index.js';

function Featured({ medium }) {
  const col = collections[medium];
  return (
    <section className="section">
      <div className="section__head">
        <h2 className="section__title">Recent {col.label.toLowerCase()}</h2>
        <Button variant="text" to={`/${medium}`}>
          View all →
        </Button>
      </div>
      <ArtworkGrid
        works={col.data.slice(0, 3)}
        showFilter={false}
        showCategory={false}
        columns={3}
        linkFor={linkFor(medium)}
      />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="hero__tag">
          Original acrylic paintings and hand-made quilts. A gallery of work made over two
          decades, where the art is always the most colourful thing in the room.
        </p>
        <div className="hero__actions">
          <Button to="/paintings">View paintings</Button>
          <Button variant="secondary" to="/quilts">
            View quilts
          </Button>
        </div>
      </section>

      {mediums
        .filter((medium) => collections[medium].data.length > 0)
        .map((medium) => (
          <Featured key={medium} medium={medium} />
        ))}
    </>
  );
}
