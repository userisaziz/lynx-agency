import { useEffect } from 'react';
import { Contact } from './components/Contact';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Included } from './components/Included';
import { Industries } from './components/Industries';
import { Navigation } from './components/Navigation';
import { Opening } from './components/Opening';
import { Services } from './components/Services';
import { Templates } from './components/Templates';
import { startMotion } from './motion/start';

export function App() {
  useEffect(() => {
    startMotion();
  }, []);

  return (
    <>
      <Navigation />
      <main>
        <Opening />
        <Templates />
        <Services />
        <Industries />
        <Included />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
