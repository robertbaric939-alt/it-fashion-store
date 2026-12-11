import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../services/apiClient.js";
import { useCart } from "../context/CartContext.jsx";
import ProductImage from "../components/ProductImage.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import { Loading, ErrorMessage } from "../components/StatusMessage.jsx";

const SIZES = ["S", "M", "L", "XL"];

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProduct(id);
        setProduct(data);
        setQuantity(1);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  function handleAdd() {
    addToCart(product, size, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  if (loading)
    return (
      <div className="container page">
        <Loading />
      </div>
    );

  if (error || !product)
    return (
      <div className="container page">
        <ErrorMessage text="Product not found or something went wrong." />
        <p className="center">
          <Link to="/products" className="btn btn-outline">Back to Shop</Link>
        </p>
      </div>
    );

  return (
    <div className="container page">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Shop", to: "/products" },
          { label: product.category },
        ]}
      />

      <div className="details">
        <ProductImage
          className="details-image"
          image={product.image}
          productId={product.id}
          alt={product.title}
        />

        <div className="details-info">
          <h1>{product.title}</h1>
          <p className="details-price">${Number(product.price).toFixed(2)}</p>
          <p className="details-description">{product.description}</p>

          <div className="details-row">
            <span>Select Color</span>
            <span className="color-swatch" title="Default" />
          </div>

          <p className="details-label">Select Size</p>
          <div className="size-options">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className={`size-btn ${size === s ? "size-active" : ""}`}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="quantity-control details-qty">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button type="button" className="btn btn-dark btn-block btn-large" onClick={handleAdd}>
            {added ? `Added to cart (size ${size}) ✓` : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
