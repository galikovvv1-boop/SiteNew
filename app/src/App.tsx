import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Portfolio from './sections/Portfolio';
import Services from './sections/Services';
import Process from './sections/Process';
import Footer from './sections/Footer';

function HomePage() {
  return (
    <div
      style={{
        background: '#0a0a0a',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      <Navigation />

      <main>
        <Hero />
        <Portfolio />
        <Services />
        <Process />
        <Footer />
      </main>
    </div>
  );
}

export default function App() {
  return <HomePage />;
}
