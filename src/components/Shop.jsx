import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../services/apiClient.js";
import ProductCard from "./ProductCard.jsx";
import { Loading, ErrorMessage } from "./StatusMessage.jsx";

const PAGE_SIZE = 12;

const SORT_OPTIONS = {
  popular: "Most Popular",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  name: "Name: A–Z",
};

// Shop prikazuje sve proizvode ili samo proizvode iz jedne kategorije (prop "category")
function Shop({ category = null, search = "" }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // izabrani filteri u sidebaru i filteri koji su primenjeni
  const [checkedCategories, setCheckedCategories] = useState([]);
  const [appliedCategories, setAppliedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState("");
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // kada se promeni kategorija ili pretraga iz URL-a, vrati se na prvu stranu
  useEffect(() => {
    setPage(1);
    setCheckedCategories([]);
    setAppliedCategories([]);
  }, [category, search]);

  const allCategories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  );

  const visibleProducts = useMemo(() => {
    let list = products;

    if (category) list = list.filter((p) => p.category === category);
    if (appliedCategories.length > 0)
      list = list.filter((p) => appliedCategories.includes(p.category));
    if (appliedMaxPrice) list = list.filter((p) => p.price <= Number(appliedMaxPrice));
    if (search) {
      const term = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.title.localeCompare(b.title));
    return sorted;
  }, [products, category, appliedCategories, appliedMaxPrice, search, sort]);

  function toggleCategory(name) {
    setCheckedCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  }

  function applyFilters() {
    setAppliedCategories(checkedCategories);
    setAppliedMaxPrice(maxPrice);
    setPage(1);
  }

  if (loading) return <Loading text="Loading products..." />;
  if (error) return <ErrorMessage />;

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageProducts = visibleProducts.slice(start, start + PAGE_SIZE);

  return (
    <div className="shop">
      <aside className="filters">
        <h3>Filters</h3>

        <p className="filters-group">Price</p>
        <label className="filters-price">
          Max $
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="any"
          />
        </label>

        {!category && (
          <>
            <p className="filters-group">Categories</p>
            {allCategories.map((name) => (
              <label key={name} className="checkbox">
                <input
                  type="checkbox"
                  checked={checkedCategories.includes(name)}
                  onChange={() => toggleCategory(name)}
                />
                <span>{name}</span>
              </label>
            ))}
          </>
        )}

        <button type="button" className="btn btn-dark btn-block" onClick={applyFilters}>
          Apply Filters
        </button>
      </aside>

      <div className="shop-main">
        <div className="shop-toolbar">
          <p>
            {visibleProducts.length === 0
              ? "Showing 0 Products"
              : `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, visibleProducts.length)} of ${visibleProducts.length} Products`}
          </p>
          <label className="sort">
            Sort by:
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(SORT_OPTIONS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {pageProducts.length === 0 ? (
          <p className="status-message">No products found.</p>
        ) : (
          <div className="product-grid">
            {pageProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button
              type="button"
              className="page-btn page-wide"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Back
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={`page-btn ${n === page ? "page-active" : ""}`}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className="page-btn page-wide"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Shop;
