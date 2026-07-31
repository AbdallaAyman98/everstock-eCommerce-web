import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { Footer } from '../components/Footer';
import {ProductsSection} from '../components/ProductsSection';
import {OfferTicker} from '../components/OfferTicker';
export function HomePage() {

  return (
    
    <div className="app">
      <Header />
      <main>
        <HeroSection />
        <OfferTicker />

        <ProductsSection />
      </main>
      <Footer />
    </div>
  );
}


