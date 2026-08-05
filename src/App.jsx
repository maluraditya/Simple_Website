import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TitaniumSection from './components/TitaniumSection';
import CameraSection from './components/CameraSection';
import ChipSection from './components/ChipSection';
import DisplaySection from './components/DisplaySection';
import BuySection from './components/BuySection';
import Cart from './components/Cart';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Cart />
      <main>
        <Hero />
        <TitaniumSection />
        <CameraSection />
        <ChipSection />
        <DisplaySection />
        <BuySection />
      </main>
      <Footer />
    </>
  );
}

export default App;
