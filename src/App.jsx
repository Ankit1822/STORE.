
import { useState } from "react";
import { motion } from "motion/react";

import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import ProductSection from "./components/ProductSection";
function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <main>
      {!introComplete && (
        <Intro onComplete={() => setIntroComplete(true)} />
      )}

      {introComplete && (
        <motion.div
          className="store-website"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Navbar />
          <Hero />
          <CategorySection />
          <ProductSection />

          <section id="categories" className="placeholder-section">
            <p>EXPLORE BY CATEGORY</p>
            <h2>Find your next device.</h2>
          </section>

          <section id="products" className="placeholder-section">
            <p>OUR COLLECTION</p>
            <h2>Technology for every day.</h2>
          </section>

          <footer className="store-footer">
            STORE. — TECHNOLOGY, MADE SIMPLE.
          </footer>
        </motion.div>
      )}
    </main>
  );
}

export default App;
