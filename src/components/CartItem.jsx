import { Link } from "react-router-dom";
import ProductImage from "./ProductImage.jsx";

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <Link to={`/products/${item.id}`}>
        <ProductImage
          className="cart-item-image"
          image={item.image}
          productId={item.id}
          alt={item.title}
        />
      </Link>

      <div className="cart-item-details">
        <div className="cart-item-top">
          <div>
            <h3 className="cart-item-name">{item.title}</h3>
            {item.size && <p className="cart-item-info">Size: {item.size}</p>}
          </div>
          <span className="cart-item-price">${item.price.toFixed(2)}</span>
        </div>

        <div className="cart-item-bottom">
          <div className="quantity-control">
            <button
              type="button"
              onClick={() => onDecrease(item.cartId)}
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              type="button"
              onClick={() => onIncrease(item.cartId)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="remove-btn"
            onClick={() => onRemove(item.cartId)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
