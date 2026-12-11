import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "cart";
const PROMO_CODES = { SALE20: 0.2 };

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

// Jedna stavka u korpi = proizvod + izabrana veličina
function makeCartId(productId, size) {
  return size ? `${productId}-${size}` : String(productId);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);

  // korpa ostaje sačuvana i nakon zatvaranja browsera
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    console.log("Cart updated:", cartItems);
  }, [cartItems]);

  function addToCart(product, size = null, quantity = 1) {
    const cartId = makeCartId(product.id, size);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartId,
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          size,
          quantity,
        },
      ];
    });
  }

  function increaseQuantity(cartId) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(cartId) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartId === cartId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  function removeFromCart(cartId) {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  }

  function clearCart() {
    setCartItems([]);
    setPromoCode(null);
    sessionStorage.removeItem("promoCode");
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Promo kod (npr. SALE20 = 20% popusta) – važi tokom sesije
  const [promoCode, setPromoCode] = useState(
    () => sessionStorage.getItem("promoCode") || null
  );

  function applyPromoCode(code) {
    const normalized = code.trim().toUpperCase();
    if (PROMO_CODES[normalized] === undefined) return false;
    setPromoCode(normalized);
    sessionStorage.setItem("promoCode", normalized);
    return true;
  }

  const discount = promoCode ? cartTotal * PROMO_CODES[promoCode] : 0;
  const finalTotal = cartTotal - discount;

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    discount,
    finalTotal,
    promoCode,
    applyPromoCode,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
