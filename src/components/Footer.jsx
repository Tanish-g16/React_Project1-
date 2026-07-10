import "../css/footer.css";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      {/* TOP SECTION */}
      <div className="footer__container">

        {/* BRAND */}
        <div className="footer__col">
          <h2>JTG Enterprises</h2>
          <p>
            Your one-stop destination for electronics, fashion,
            and lifestyle products at the best prices.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer__col">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/categories">Categories</a>
          <a href="/deals">Deals</a>
        </div>

        {/* SUPPORT */}
        <div className="footer__col">
          <h3>Support</h3>
          <a href="/help">Help Center</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* SOCIAL */}
        <div className="footer__col">
          <h3>Follow Us</h3>
          <div className="social">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer__bottom">
        <p>© 2026 JTG Enterprises. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;