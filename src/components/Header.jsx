import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { CartIcon, SearchIcon, UserIcon } from "./Icons.jsx";

function Header() {
  const { cartCount } = useCart();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [search, setSearch] = useState(searchParams.get("search") || "");

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  function closeMenus() {
    setMenuOpen(false);
    setUserMenuOpen(false);
  }

  function handleSearch(e) {
    e.preventDefault();
    const term = search.trim();
    navigate(term ? `/products?search=${encodeURIComponent(term)}` : "/products");
    closeMenus();
  }

  function handleLogout() {
    logout();
    closeMenus();
    navigate("/");
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={closeMenus} aria-label="IT Fashion Store home">
          <img src="/images/logo.png" alt="IT Fashion Store" />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>

        <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenus}>Home</NavLink>
          <NavLink to="/products" onClick={closeMenus}>Shop</NavLink>
          <NavLink to="/aboutUs" onClick={closeMenus}>About</NavLink>
          <a href="#contact" onClick={closeMenus}>Contact</a>
          <NavLink to="/products?sale=1" className="nav-sale" onClick={closeMenus}>
            Sale!
          </NavLink>
        </nav>

        <form className="search" onSubmit={handleSearch} role="search">
          <input
            type="search"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">
            <SearchIcon />
          </button>
        </form>

        <div className="header-icons">
          <Link to="/cart" className="icon-btn cart-link" onClick={closeMenus} aria-label="Cart">
            <CartIcon />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <div className="user-menu">
            <button
              type="button"
              className="icon-btn"
              aria-label="Account"
              onClick={() => setUserMenuOpen((open) => !open)}
            >
              <UserIcon />
            </button>

            {userMenuOpen && (
              <div className="user-dropdown">
                {isLoggedIn ? (
                  <>
                    <p className="user-email">{user.email}</p>
                    <Link to="/cart" onClick={closeMenus}>My cart</Link>
                    <button type="button" onClick={handleLogout}>Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={closeMenus}>Login</Link>
                    <Link to="/register" onClick={closeMenus}>Create an account</Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
