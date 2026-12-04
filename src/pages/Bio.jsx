const PARAGRAPHS = [
  'Raised in a household of artists, Sara Mayeno was exposed to art every day growing up. She received her BA in mathematics at the University of California, Berkeley and her teaching certification at the University of Massachusetts, Boston.',
  'While studying mathematics at UC Berkeley and then after graduating, Ms. Mayeno continued taking art classes. After teaching for 10 years, she decided to take time off to spend more time caring for her young children and developing her art.',
  'In 1999, while taking a painting class from artist Frank Cole, Ms. Mayeno tried painting with acrylic on canvas for the first time. Very pleased with this medium, she has been painting with acrylics ever since. She also works in other media, including textile and tile.',
];

export default function Bio() {
  return (
    <>
      <header className="page-head">
        <p className="page-head__eyebrow">About</p>
        <h1 className="page-title">Bio</h1>
      </header>
      <div className="panel">
        <div className="prose">
          {PARAGRAPHS.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </>
  );
}
