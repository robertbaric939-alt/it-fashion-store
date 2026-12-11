import { Link } from "react-router-dom";

const categories = [
  { slug: "women", name: "Women", image: "/images/women.jpg" },
  { slug: "kids", name: "Kids", image: "/images/kids.jpg" },
  { slug: "men", name: "Men", image: "/images/men.jpg" },
];

const brands = [
  { name: "Bershka", className: "brand-bershka" },
  { name: "H&M", className: "brand-hm" },
  { name: "ZARA", className: "brand-zara" },
  { name: "KOTON", className: "brand-koton" },
];

function Home() {
  return (
    <>
      {/* Hero – Discover Brands */}
      <section className="hero">
        <div className="container">
          <div className="hero-top">
            <div className="hero-text">
              <h1>Discover Brands</h1>
              <p>
                Discover a collection that blends style and comfort. Browse our
                carefully selected pieces of modern clothing that follow the latest
                trends while staying true to your unique style.
              </p>
            </div>
            <img className="hero-logo" src="/images/logo-big.png" alt="IT Fashion Store" />
          </div>

          <div className="brands">
            {brands.map((brand) => (
              <Link key={brand.name} to="/products" className={`brand ${brand.className}`}>
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container new-arrivals">
        <h2 className="section-heading">New Arrivals</h2>
        <div className="category-grid">
          {categories.map((category) => (
            <article key={category.slug} className="category-card">
              <Link to={`/products?category=${category.slug}`}>
                <img src={category.image} alt={category.name} />
              </Link>
              <Link
                to={`/products?category=${category.slug}`}
                className="btn btn-dark btn-small category-btn"
              >
                {category.name}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Promo */}
      <section className="promo">
        <div className="promo-images">
          <img src="/images/promo-1.jpg" alt="Autumn collection" />
          <img src="/images/promo-2.jpg" alt="Kids autumn collection" />
        </div>
        <div className="promo-bar">
          <div className="container promo-bar-inner">
            <h2>Enjoy 20% Off This Season’s Styles</h2>
            <Link to="/products" className="btn btn-dark btn-small">
              Show All
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
