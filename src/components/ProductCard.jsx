import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import ProductImage from "./ProductImage.jsx";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-image">
        <ProductImage image={product.image} productId={product.id} alt={product.title} />
      </Link>

      <Link to={`/products/${product.id}`} className="product-card-title">
        {product.title}
      </Link>
      <p className="product-card-price">${Number(product.price).toFixed(2)}</p>

      <button type="button" className="btn btn-outline btn-block btn-small" onClick={handleAdd}>
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </article>
  );
}

export default ProductCard;
