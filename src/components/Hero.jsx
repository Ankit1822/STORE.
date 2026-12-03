
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="store-hero">
      <div className="hero-copy">
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          DISCOVER WHAT'S NEXT — 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
        >
          Better tech.
          <br />
          <span>Better living.</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Explore thoughtfully selected smartphones,
          laptops, televisions and tablets.
          Find the technology that fits your world.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <a href="#products" className="shop-button">
            SHOP COLLECTION <span>↗</span>
          </a>

          <a href="#categories" className="text-link">
            EXPLORE CATEGORIES
          </a>
        </motion.div>

        <div className="hero-meta">
          <span>CURATED TECHNOLOGY</span>
          <span>QUALITY. PERFORMANCE. DESIGN.</span>
        </div>
      </div>

      <motion.div
        className="hero-product"
        initial={{ opacity: 0, scale: 0.94, x: 25 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.25 }}
      >
        <img
          src="https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=1200&q=85"
          alt="Premium smartphone product showcase"
          fetchPriority="high"
        />

        <div className="hero-product-label">
          <span>01 / FEATURED DEVICE</span>
          <span>DISCOVER MORE ↗</span>
        </div>
      </motion.div>
    </section>
  );
}
