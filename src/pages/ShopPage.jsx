import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Shop from "../components/Shop.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

// slug iz URL-a -> naziv kategorije na API-ju
const CATEGORIES = {
  women: { api: "Women Clothing", label: "Women" },
  men: { api: "Men Clothing", label: "Men" },
  kids: { api: "Kids Clothing", label: "Kids" },
  footwear: { api: "Footwear", label: "Footwear" },
  accessories: { api: "Accessories", label: "Accessories" },
};

function ShopPage() {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get("category");
  const search = searchParams.get("search") || "";
  const isSale = searchParams.get("sale") === "1";
  const category = slug ? CATEGORIES[slug] : null;

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  let title = "View All Products";
  if (category) title = `${category.label} Collection`;
  if (search) title = `Results for “${search}”`;
  if (isSale) title = "Season Sale";

  function handleSubscribe(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <>
      <div className="container page">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/products" },
            { label: category ? category.label : "View All" },
          ]}
        />
        <h1 className="page-title">{title}</h1>
        {isSale && (
          <p className="sale-note">
            Use promo code <strong>SALE20</strong> in your cart for 20% off.
          </p>
        )}

        <Shop category={category ? category.api : null} search={search} />
      </div>

      <section className="newsletter">
        <div className="container newsletter-inner">
          <h2>STAY UP TO DATE ABOUT OUR BEST OFFERS!</h2>
          {subscribed ? (
            <p className="newsletter-thanks">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-dark btn-block">
                Subscribe to Newsletter
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

export default ShopPage;
