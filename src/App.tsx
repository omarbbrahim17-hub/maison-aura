import Header from './components/Header';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Features from './components/Features';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <section id="about" className="about-section container fade-in" style={{ padding: '120px 0' }}>
          <div className="about-content">
            <h2 style={{ fontSize: '3rem', marginBottom: '30px' }}>Notre Philosophie</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-secondary)', maxWidth: '800px', lineHeight: '1.8' }}>
              Maison Aura est née de la volonté de créer une garde-robe intemporelle, loin des cycles éphémères de la fast-fashion.
              Chaque pièce est pensée à Paris et confectionnée dans nos ateliers partenaires sélectionnés pour leur savoir-faire exceptionnel.
              Nous privilégions les fibres naturelles et les processus de production éthiques pour vous offrir des vêtements qui traversent les années avec élégance.
            </p>
          </div>
        </section>
        <Features />
        <ProductList />
      </main>
      <Footer />
    </div>
  );
}

export default App;
