import { Button } from '../components/taupe.jsx';

const EMAIL = 'smayeno@yahoo.com';

export default function Contact() {
  return (
    <>
      <header className="page-head">
        <p className="page-head__eyebrow">Get in touch</p>
        <h1 className="page-title">Contact</h1>
      </header>
      <div className="panel">
        <div className="prose">
          <p>
            For questions about a particular piece, availability, commissions or exhibitions,
            email Sara directly. She reads every message.
          </p>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <Button href={`mailto:${EMAIL}`}>Email Sara</Button>
        </div>
      </div>
    </>
  );
}
