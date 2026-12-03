
import { useState } from "react";
import { motion } from "motion/react";

import { useCart } from "../context/CartContext.jsx";
import { useSearch } from "../context/SearchContext.jsx";

import CartDrawer from "./CartDrawer.jsx";

const categories = [
  "Smartphones",
  "Laptops",
  "Televisions",
  "Tablets",
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const { cartCount } = useCart();
  const { searchQuery, setSearchQuery } = useSearch();

  const handleSearchClose = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const handleSearchSubmit = (event) => {
  event.preventDefault();

  setSearchOpen(false);

  setTimeout(() => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 100);
};

  return (
    <>
      <motion.header
        className="store-header"
        initial={{ y: -25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65 }}
      >
        <div className="announcement">
          FREE SHIPPING ON SELECTED PRODUCTS
        </div>

        <div className="navbar-main">
          <a href="#" className="store-logo">
            STORE<span>.</span>
          </a>

          <nav className={`store-nav ${menuOpen ? "active" : ""}`}>
            {categories.map((category) => (
              <a
                href="#categories"
                key={category}
                onClick={() => setMenuOpen(false)}
              >
                {category}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <button
              className="nav-text-button"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              SEARCH
            </button>

            <button
              className="cart-link"
              onClick={() => setCartOpen(true)}
            >
              BAG <span>{cartCount}</span>
            </button>

            <button
              className="mobile-menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>

      {searchOpen && (
  <form
    className="search-panel"
    onSubmit={handleSearchSubmit}
  >
    <input
      type="search"
      placeholder="Search smartphones, laptops, TVs..."
      value={searchQuery}
      onChange={(event) =>
        setSearchQuery(event.target.value)
      }
      autoFocus
    />

    <button type="submit">
      SEARCH →
    </button>

    <button type="button" onClick={handleSearchClose}>
      CLEAR
    </button>
  </form>
)}
      </motion.header>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </>
  );
}
