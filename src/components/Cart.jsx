import { useCart } from "../context/CartContext.jsx";
import CartItem from "./CartItem.jsx";

// Korpa iz prethodnih assignmenata – sada koristi podatke iz CartContext-a
function Cart() {
  const { cartItems, cartTotal, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <p className="cart-message">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="cart">
      {cartItems.map((item) => (
        <CartItem
          key={item.cartId}
          item={item}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
        />
      ))}

      <div className="cart-total">
        <span>${cartTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default Cart;
