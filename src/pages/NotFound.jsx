import { Button } from '../components/taupe.jsx';

export default function NotFound() {
  return (
    <>
      <header className="page-head">
        <p className="page-head__eyebrow">404</p>
        <h1 className="page-title">Page not found</h1>
        <p className="page-lead">The page you were looking for isn’t here.</p>
      </header>
      <Button to="/">Back to home</Button>
    </>
  );
}
