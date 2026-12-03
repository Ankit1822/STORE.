
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import { products } from "../data/product.js";
import ProductCard from "./ProductCard.jsx";

import { useCart } from "../context/CartContext.jsx";
import { useSearch } from "../context/SearchContext.jsx";

const tabs = [
  "All Products",
  "Smartphones",
  "Laptops",
  "Televisions",
  "Tablets",
];

export default function ProductSection() {
  const [activeTab, setActiveTab] = useState("All Products");
  const [wishlist, setWishlist] = useState([]);
  const [notification, setNotification] = useState("");

  const { addToCart, cartCount } = useCart();

  const { searchQuery, setSearchQuery } = useSearch();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeTab === "All Products" ||
      product.category === activeTab;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      !query ||
      [
        product.name,
        product.brand,
        product.category,
        product.description,
      ]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(query)
        );

    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product) => {
    addToCart(product);

    setNotification(`${product.name} added to bag`);

    window.setTimeout(() => {
      setNotification("");
    }, 2200);
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchQuery("");
  };

  const handleBackToProducts = () => {
    setSearchQuery("");
    setActiveTab("All Products");
  };

  return (
    <section className="product-section" id="products">
      <div className="product-section-heading">
        <div>
          <p className="section-overline">
            THE COLLECTION
          </p>

          <h2>
            {searchQuery.trim() ? "Search" : "Trending"}
            <br />
            <span>
              {searchQuery.trim()
                ? "results."
                : "right now."}
            </span>
          </h2>
        </div>

        <div className="product-header-info">
          <p>
            Discover our selection of popular
            devices and everyday technology.
          </p>

          <span>BAG: {cartCount} ITEMS</span>
        </div>
      </div>

      {searchQuery.trim() && (
        <button
          className="back-to-products"
          onClick={handleBackToProducts}
        >
          ← BACK TO ALL PRODUCTS
        </button>
      )}

      <div className="product-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={
              activeTab === tab ? "active-tab" : ""
            }
            onClick={() => handleTabChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div layout className="product-grid">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <ProductCard
                product={product}
                onAddToCart={handleAddToCart}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProducts.length === 0 && (
        <div className="no-search-results">
          <h3>No products found.</h3>
          <p>
            Try searching with another product name or brand.
          </p>
        </div>
      )}

      <div className="product-section-footer">
        <span>CURATED FOR EVERYDAY LIFE.</span>
        <span>{filteredProducts.length} PRODUCTS</span>
      </div>

      <AnimatePresence>
        {notification && (
          <motion.div
            className="cart-notification"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
