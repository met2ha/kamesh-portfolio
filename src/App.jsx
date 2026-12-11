import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Toast from './components/Toast';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Inside from './components/Inside';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  // A link like /#contact can't jump on load because React renders after the page loads, so jump once mounted.
  useEffect(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  }, []);

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <Cursor />
      <Toast />
      <Nav />
      <main id="top">
        <Hero revealed={loaded} />
        <About />
        <Work />
        <Inside />
        <Journey />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
