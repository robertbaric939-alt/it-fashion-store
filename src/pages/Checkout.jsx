import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cart from "../components/Cart.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { createCart } from "../services/apiClient.js";

const DRAFT_KEY = "checkoutDraft"; // sessionStorage – samo tokom sesije
const SAVED_KEY = "savedContact"; // localStorage – "Save contact information"

const COUNTRIES = ["Bosnia and Herzegovina", "Croatia", "Serbia", "Montenegro", "Slovenia"];
const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
const YEARS = Array.from({ length: 10 }, (_, i) => String(new Date().getFullYear() + i));

const emptyShipping = {
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  country: "",
  city: "",
  zipcode: "",
};

function loadShipping() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
    const saved = JSON.parse(localStorage.getItem(SAVED_KEY));
    return { ...emptyShipping, ...saved, ...draft };
  } catch {
    return emptyShipping;
  }
}

function Checkout() {
  const { cartItems, finalTotal, clearCart } = useCart();
  const { isLoggedIn, userId } = useAuth();

  const [shipping, setShipping] = useState(loadShipping);
  const [saveContact, setSaveContact] = useState(
    () => localStorage.getItem(SAVED_KEY) !== null
  );
  const [payment, setPayment] = useState("paypal");
  // podaci o kartici se nigde ne čuvaju
  const [card, setCard] = useState({ name: "", number: "", month: "", year: "", cvc: "" });

  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(shipping));
  }, [shipping]);

  function handleShipping(e) {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  }

  function handleCard(e) {
    setCard({ ...card, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (!shipping.firstName.trim()) newErrors.firstName = "Required.";
    if (!shipping.lastName.trim()) newErrors.lastName = "Required.";
    if (!shipping.address.trim()) newErrors.address = "Address is required.";
    if (!shipping.country) newErrors.country = "Required.";
    if (!shipping.city.trim()) newErrors.city = "Required.";
    if (!/^\d{4,6}$/.test(shipping.zipcode)) newErrors.zipcode = "Invalid zipcode.";

    if (payment === "paypal") {
      if (!card.name.trim()) newErrors.cardName = "Cardholder name is required.";
      if (!/^\d{16}$/.test(card.number.replace(/\s/g, "")))
        newErrors.cardNumber = "Card number must have 16 digits.";
      if (!card.month) newErrors.month = "Required.";
      if (!card.year) newErrors.year = "Required.";
      if (!/^\d{3}$/.test(card.cvc)) newErrors.cvc = "3 digits.";
    }
    return newErrors;
  }

  async function handlePay(e) {
    e.preventDefault();
    setError(null);

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      setSending(true);
      // simulacija kupovine: korpa se šalje na API kao nova korpa ulogovanog korisnika
      const savedCart = await createCart(userId, cartItems);
      console.log("Order saved:", savedCart);

      if (saveContact) localStorage.setItem(SAVED_KEY, JSON.stringify(shipping));
      else localStorage.removeItem(SAVED_KEY);

      setOrder({ id: savedCart.id, total: finalTotal });
      clearCart();
      sessionStorage.removeItem(DRAFT_KEY);
    } catch (err) {
      console.error(err);
      setError("Payment failed. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const crumbs = [
    { label: "Home", to: "/" },
    { label: "Cart", to: "/cart" },
    { label: "Checkout" },
  ];

  if (order) {
    return (
      <div className="container page">
        <Breadcrumbs items={crumbs} />
        <div className="form-box center">
          <h1 className="page-title">Thank you for your order!</h1>
          <p>
            Order #{order.id} – total ${order.total.toFixed(2)}
          </p>
          <Link to="/products" className="btn btn-dark">Continue shopping</Link>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="container page">
        <Breadcrumbs items={crumbs} />
        <h1 className="page-title">Checkout</h1>
        <p className="status-message">
          Please{" "}
          <Link to="/login" state={{ from: "/checkout", message: "Log in to finish your order." }}>
            log in
          </Link>{" "}
          to finish your order.
        </p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container page">
        <Breadcrumbs items={crumbs} />
        <h1 className="page-title">Checkout</h1>
        <Cart />
      </div>
    );
  }

  return (
    <div className="container page">
      <Breadcrumbs items={crumbs} />
      <h1 className="page-title">Checkout</h1>

      <div className="checkout">
        <form onSubmit={handlePay} noValidate>
          <h2 className="checkout-heading">Shipping Information</h2>
          <div className="form-panel">
            <div className="grid-2">
              <Field label="First Name" name="firstName" value={shipping.firstName} onChange={handleShipping} error={errors.firstName} />
              <Field label="Last Name" name="lastName" value={shipping.lastName} onChange={handleShipping} error={errors.lastName} />
            </div>
            <Field label="Address" name="address" value={shipping.address} onChange={handleShipping} error={errors.address} />
            <Field label="Apartment, suite, etc." name="apartment" value={shipping.apartment} onChange={handleShipping} />

            <div className="grid-3">
              <label className="field">
                Country
                <select name="country" value={shipping.country} onChange={handleShipping}>
                  <option value="" />
                  {COUNTRIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                {errors.country && <span className="field-error">{errors.country}</span>}
              </label>
              <Field label="City" name="city" value={shipping.city} onChange={handleShipping} error={errors.city} />
              <Field label="Zipcode" name="zipcode" value={shipping.zipcode} onChange={handleShipping} error={errors.zipcode} />
            </div>

            <label className="checkbox">
              <input
                type="checkbox"
                checked={saveContact}
                onChange={(e) => setSaveContact(e.target.checked)}
              />
              <span>Save contact information</span>
            </label>
          </div>

          <h2 className="checkout-heading">Payment Information</h2>
          <div className="form-panel">
            <div className="payment-toggle">
              <button
                type="button"
                className={`pay-option paypal ${payment === "paypal" ? "pay-active" : ""}`}
                onClick={() => setPayment("paypal")}
              >
                <span className="paypal-p">P</span> PayPal
              </button>
              <button
                type="button"
                className={`pay-option ${payment === "cash" ? "pay-active" : ""}`}
                onClick={() => setPayment("cash")}
              >
                Cash
              </button>
            </div>

            {payment === "paypal" ? (
              <>
                <Field label="Cardholder Name" name="name" value={card.name} onChange={handleCard} error={errors.cardName} />
                <Field label="Card Number" name="number" value={card.number} onChange={handleCard} error={errors.cardNumber} inputMode="numeric" autoComplete="off" />
                <div className="grid-3">
                  <label className="field">
                    Month
                    <select name="month" value={card.month} onChange={handleCard}>
                      <option value="" />
                      {MONTHS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                    {errors.month && <span className="field-error">{errors.month}</span>}
                  </label>
                  <label className="field">
                    Year
                    <select name="year" value={card.year} onChange={handleCard}>
                      <option value="" />
                      {YEARS.map((y) => (
                        <option key={y}>{y}</option>
                      ))}
                    </select>
                    {errors.year && <span className="field-error">{errors.year}</span>}
                  </label>
                  <Field label="CVC" name="cvc" value={card.cvc} onChange={handleCard} error={errors.cvc} inputMode="numeric" autoComplete="off" />
                </div>
              </>
            ) : (
              <p className="field-hint">You will pay in cash when the order is delivered.</p>
            )}

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-dark btn-block btn-large" disabled={sending}>
              {sending ? "Processing..." : `Pay $${finalTotal.toFixed(2)}`}
            </button>
          </div>
        </form>

        <div>
          <h2 className="checkout-heading">Review your Cart</h2>
          <Cart />
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, ...inputProps }) {
  return (
    <label className="field">
      {label}
      <input {...inputProps} />
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

export default Checkout;
