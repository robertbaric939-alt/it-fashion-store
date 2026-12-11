import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cart from "../components/Cart.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import { useCart } from "../context/CartContext.jsx";

function CartPage() {
  const { cartItems, cartTotal, discount, finalTotal, promoCode, applyPromoCode } = useCart();
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [codeMessage, setCodeMessage] = useState(null);

  function handleApply() {
    if (!code.trim()) return;
    const ok = applyPromoCode(code);
    setCodeMessage(ok ? "Promo code applied!" : "This promo code is not valid.");
    if (ok) setCode("");
  }

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
      <h1 className="page-title">Your Cart</h1>

      <div className="cart-layout">
        <Cart />

        <aside className="summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>
          <div className="summary-row">
            <span>Discount{promoCode ? ` (${promoCode})` : ""}</span>
            <strong>{discount > 0 ? `-$${discount.toFixed(2)}` : "0"}</strong>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${finalTotal.toFixed(2)}</span>
          </div>

          <div className="promo-code">
            <input
              type="text"
              placeholder="Add promo code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button type="button" className="btn btn-dark" onClick={handleApply}>
              Apply
            </button>
          </div>
          {codeMessage && <p className="field-hint">{codeMessage}</p>}

          <button
            type="button"
            className="btn btn-dark btn-block btn-large"
            disabled={cartItems.length === 0}
            onClick={() => navigate("/checkout")}
          >
            Go To Checkout
          </button>

          <div className="summary-info">
            <p>Prices and costs are not displayed until you complete your purchase.</p>
            <p>
              You have 30 days to change your mind. Read more about{" "}
              <Link to="/aboutUs">Delivery and Return</Link>.
            </p>
            <p>
              Need help? Please contact <a href="#contact">Customer Support</a>.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CartPage;
