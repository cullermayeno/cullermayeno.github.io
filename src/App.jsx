import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Bio from './pages/Bio.jsx';
import Gallery from './pages/Gallery.jsx';
import WorkDetail from './pages/WorkDetail.jsx';
import Events from './pages/Events.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { mediums } from './data/index.js';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="bio" element={<Bio />} />
        {mediums.map((medium) => (
          <Route key={medium} path={medium}>
            <Route index element={<Gallery medium={medium} />} />
            <Route path=":id" element={<WorkDetail medium={medium} />} />
          </Route>
        ))}
        <Route path="events" element={<Events />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
