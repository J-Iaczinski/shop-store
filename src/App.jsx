import './index.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoMarquee } from './components/LogoMarquee';
import { useEffect, useState } from 'react';
import { NewArrivals } from './components/NewArrivals';
import { TopProducts } from './components/TopProducts';
import { Category } from './components/Category';
import { CustomerCarroussel } from './components/CustomerCarroussel';
import { Footer } from './components/Footer';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }

        const json = await response.json();
        setProducts(json);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  return (
    <>
      <Navbar />
      <main className="w-full">
        <Hero />
      </main>
      <LogoMarquee />
      <NewArrivals products={products} loading={loading} error={error} />
      <TopProducts products={products} loading={loading} error={error} />
      <Category />
      <CustomerCarroussel />
      <Footer />
    </>
  );
}

export default App;
