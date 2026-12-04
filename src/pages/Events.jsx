import { Button } from '../components/taupe.jsx';

// Add shows here as objects: { title, date, location, detail }.
const EVENTS = [];

export default function Events() {
  return (
    <>
      <header className="page-head">
        <p className="page-head__eyebrow">Shows &amp; Exhibitions</p>
        <h1 className="page-title">Events</h1>
      </header>

      {EVENTS.length === 0 ? (
        <div className="panel">
          <div className="prose">
            <p>No events are scheduled at the moment. Please check back, or get in touch to ask about upcoming shows and available work.</p>
            <Button to="/contact">Contact Sara</Button>
          </div>
        </div>
      ) : (
        <ul className="event-list">
          {EVENTS.map((e, i) => (
            <li key={i} className="event">
              <div className="event__date">{e.date}</div>
              <div>
                <h2 className="event__title">{e.title}</h2>
                <p className="event__meta">{e.location}</p>
                {e.detail ? <p className="event__detail">{e.detail}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
