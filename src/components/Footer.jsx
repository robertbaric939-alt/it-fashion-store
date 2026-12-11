import { Link } from "react-router-dom";
import { FacebookIcon, InstagramIcon, TiktokIcon } from "./Icons.jsx";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-columns">
        <div>
          <h4>SHOP</h4>
          <Link to="/products?category=women">Dresses</Link>
          <Link to="/products?category=women">Jackets</Link>
          <Link to="/products?category=women">Skirts</Link>
          <Link to="/products?category=footwear">Shoes &amp; Bags</Link>
          <Link to="/products">Gift Cards</Link>
          <Link to="/products?sale=1">Sales &amp; Offers</Link>
        </div>

        <div>
          <h4>INFORMATION</h4>
          <Link to="/aboutUs">About</Link>
          <Link to="/aboutUs">Terms and Conditions</Link>
          <Link to="/aboutUs">Privacy Policy</Link>
          <Link to="/aboutUs">Delivery and Return</Link>
        </div>

        <div>
          <h4>CUSTOMER SUPPORT</h4>
          <a href="mailto:info@itfashionstore.com">Contact</a>
          <a href="mailto:info@itfashionstore.com">Help</a>
          <Link to="/aboutUs">FAQ</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Designed and developed by: <strong>ITAcademy</strong>
        </p>
        <div className="socials">
          <a href="#" aria-label="Facebook"><FacebookIcon /></a>
          <a href="#" aria-label="Instagram"><InstagramIcon /></a>
          <a href="#" aria-label="TikTok"><TiktokIcon /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
