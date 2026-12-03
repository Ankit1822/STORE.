
import { motion } from "motion/react";
import { formatPrice } from "../data/product.js";

export default function ProductCard({
  product,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) {
  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) * 100
  );

  return (
    <motion.article className="product-card">
      <div className="product-image-container">
        {/* <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        /> */}

        <img
  src={product.image}
  alt={product.name}
  className="product-image"
  loading="lazy"
  onError={(e) => {
    console.log("IMAGE FAILED:", product.name, product.image);
    e.currentTarget.style.display = "none";
  }}
  onLoad={() => {
    // console.log("IMAGE LOADED:", product.name);
  }}
/>

        <span className="product-badge">
          {product.badge}
        </span>

        <button
          className={`wishlist-button ${isWishlisted ? "wishlisted" : ""}`}
          onClick={() => onToggleWishlist(product.id)}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

        <button
          className="quick-add-button"
          onClick={() => onAddToCart(product)}
        >
          ADD TO BAG +
        </button>
      </div>

      <div className="product-information">
        <p className="product-brand">{product.brand}</p>

        <h3>{product.name}</h3>

        <div className="product-rating">
          <span>★ {product.rating}</span>
          <span>({product.reviews} reviews)</span>
        </div>

        <div className="product-pricing">
          <strong>{formatPrice(product.price)}</strong>
          <del>{formatPrice(product.originalPrice)}</del>
          <span>{discount}% OFF</span>
        </div>
      </div>
    </motion.article>
  );
}
