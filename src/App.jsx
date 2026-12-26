import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CollectionsBar from './components/CollectionsBar';
import ShopSection from './components/ShopSection';
import BrandStory from './components/BrandStory';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <CartProvider>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <CollectionsBar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <ShopSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <BrandStory />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}