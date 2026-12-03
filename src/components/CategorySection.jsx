
import { motion } from "motion/react";

const categories = [
  {
    id: 1,
    name: "Smartphones",
    subtitle: "Power in your pocket.",
    count: "EXPLORE PHONES",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=85",
    className: "category-phone",
  },
  {
    id: 2,
    name: "Laptops",
    subtitle: "Built for what is next.",
    count: "EXPLORE LAPTOPS",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=85",
    className: "category-laptop",
  },
  {
    id: 3,
    name: "Televisions",
    subtitle: "See every detail.",
    count: "EXPLORE TVS",
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900&q=85",
    className: "category-tv",
  },
  {
    id: 4,
    name: "Tablets",
    subtitle: "Creativity without limits.",
    count: "EXPLORE TABLETS",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=900&q=85",
    className: "category-tablet",
  },
];

function CategoryCard({ category, index }) {
  return (
    <motion.a
      href="#products"
      className={`category-card ${category.className}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
      }}
    >
      <div className="category-image-wrap">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
        />

        <span className="category-image-number">
          0{category.id}
        </span>
      </div>

      <div className="category-info">
        <div>
          <h3>{category.name}</h3>
          <p>{category.subtitle}</p>
        </div>

        <span className="category-link">
          {category.count} ↗
        </span>
      </div>
    </motion.a>
  );
}

export default function CategorySection() {
  return (
    <section className="category-section" id="categories">
      <div className="category-heading">
        <div>
          <p className="section-overline">
            EXPLORE OUR COLLECTION
          </p>

          <h2>
            Find your
            <br />
            <span>perfect match.</span>
          </h2>
        </div>

        <p className="category-description">
          From everyday essentials to powerful
          innovations, discover technology that
          fits your lifestyle.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => (
          <CategoryCard
            key={category.id}
            category={category}
            index={index}
          />
        ))}
      </div>

      <div className="category-bottom">
        <span>FOUR CATEGORIES. ENDLESS POSSIBILITIES.</span>
        <span>SCROLL TO DISCOVER ↓</span>
      </div>
    </section>
  );
}
