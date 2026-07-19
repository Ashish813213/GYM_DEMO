import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/About';
import Equipment from './components/Equipment';
import Trainers from './components/Trainers';
import Transformations from './components/Transformations';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <Features />
          <Equipment />
          <Trainers />
          <Transformations />
          <Pricing />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;