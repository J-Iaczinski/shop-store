import './index.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

function App() {
  return (
    <>
      <Navbar />
      <main className="w-full">
        <Hero />
      </main>
    </>
  );
}

export default App;
