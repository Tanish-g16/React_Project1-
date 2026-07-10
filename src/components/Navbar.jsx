import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
  FaQuestionCircle,
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import logo from "../assets/logo.png";
import products from "../data/products";

import "../css/navbar.css";

function Navbar() {

  /* ===========================
      STATES
  =========================== */

  const [menuOpen, setMenuOpen] = useState(false);

  const [helpOpen, setHelpOpen] = useState(false);

  const [accountOpen, setAccountOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [searchOpen, setSearchOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  // Temporary authentication
  const [isLoggedIn] = useState(false);

  /* ===========================
      REFS
  =========================== */

  const searchRef = useRef(null);

  const helpRef = useRef(null);

  const accountRef = useRef(null);

  /* ===========================
      SEARCH
  =========================== */

  const filteredProducts =
    search.trim() === ""
      ? []
      : products
          .filter((product) =>
            product.name
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .slice(0, 6);

  /* ===========================
      STICKY NAVBAR
  =========================== */

  useEffect(() => {

    const handleScroll = () => {

      setIsScrolled(window.scrollY > 20);

    };

    window.addEventListener("scroll", handleScroll);

    return () => {

      window.removeEventListener("scroll", handleScroll);

    };

  }, []);

  /* ===========================
      CLICK OUTSIDE
  =========================== */

  useEffect(() => {

    function handleOutsideClick(e) {

      if (
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {
        setSearchOpen(false);
      }

      if (
        helpRef.current &&
        !helpRef.current.contains(e.target)
      ) {
        setHelpOpen(false);
      }

      if (
        accountRef.current &&
        !accountRef.current.contains(e.target)
      ) {
        setAccountOpen(false);
      }

    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

    };

  }, []);

  /* ===========================
      JSX
  =========================== */

  return (

    <header
      className={`navbar ${
        isScrolled ? "navbar-scrolled" : ""
      }`}
    >

      {/* ================= TOP ================= */}

      <div className="navbar-top">

        {/* LOGO */}

        <Link
          to="/"
          className="navbar-logo"
        >

          <img
            src={logo}
            alt="JTG Enterprises"
          />

        </Link>

        {/* SEARCH */}

        <div
          className="search-wrapper"
          ref={searchRef}
        >

          <div className="search-input-wrapper">

            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search products, brands and categories..."
              value={search}
              onChange={(e) => {

                setSearch(e.target.value);

                setSearchOpen(true);

              }}
              onFocus={() => setSearchOpen(true)}
            />

          </div>

          {/* Search suggestions come in Part 2 */}

        </div>

        {/* RIGHT SECTION */}

        <div className="navbar-right">
                    {/* ================= HELP ================= */}

          <div
            className="nav-dropdown"
            ref={helpRef}
          >
            <button
              className={`nav-btn ${helpOpen ? "active" : ""}`}
              onClick={() => {
                setHelpOpen(!helpOpen);
                setAccountOpen(false);
              }}
            >
              <FaQuestionCircle />
              <span>Help</span>
              <FaChevronDown className="dropdown-arrow" />
            </button>

            {helpOpen && (
              <div className="dropdown-menu">

                <NavLink to="/contact">Contact Us</NavLink>

                <NavLink to="/faq">FAQs</NavLink>

                <NavLink to="/shipping-policy">
                  Shipping Policy
                </NavLink>

                <NavLink to="/returns">
                  Returns & Refunds
                </NavLink>

                <NavLink to="/track-order">
                  Track Order
                </NavLink>

              </div>
            )}
          </div>

          {/* ================= WISHLIST ================= */}

          <NavLink
            to="/wishlist"
            className="icon-button"
          >
            <FaHeart />

            <span className="badge">
              0
            </span>
          </NavLink>

          {/* ================= CART ================= */}

          <NavLink
            to="/cart"
            className="icon-button"
          >
            <FaShoppingCart />

            <span className="badge">
              0
            </span>
          </NavLink>

          {/* ================= ACCOUNT ================= */}

          <div
            className="nav-dropdown"
            ref={accountRef}
          >
            <button
              className={`nav-btn ${accountOpen ? "active" : ""}`}
              onClick={() => {
                setAccountOpen(!accountOpen);
                setHelpOpen(false);
              }}
            >
              <FaUserCircle />

              <span>
                {isLoggedIn ? "My Account" : "Account"}
              </span>

              <FaChevronDown className="dropdown-arrow" />
            </button>

            {accountOpen && (
              <div className="dropdown-menu">

                {!isLoggedIn ? (
                  <>
                    <NavLink to="/login">
                      Login
                    </NavLink>

                    <NavLink to="/register">
                      Register
                    </NavLink>
                  </>
                ) : (
                  <>
                    <NavLink to="/profile">
                      My Profile
                    </NavLink>

                    <NavLink to="/orders">
                      My Orders
                    </NavLink>

                    <NavLink to="/wishlist">
                      Wishlist
                    </NavLink>

                    <button
                      className="logout-button"
                    >
                      Logout
                    </button>
                  </>
                )}

              </div>
            )}
          </div>

          {/* ================= MOBILE MENU ================= */}

          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* ================= SEARCH SUGGESTIONS ================= */}

      {searchOpen && search.trim() !== "" && (

        <div className="search-dropdown">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <NavLink
                key={product.id}
                to={`/products/${product.id}`}
                className="search-item"
                onClick={() => {
                  setSearch("");
                  setSearchOpen(false);
                }}
              >

                <img
                  src={product.image}
                  alt={product.name}
                />

                <div className="search-info">

                  <h4>{product.name}</h4>

                  <p>
                    ₹{product.price.toLocaleString()}
                  </p>

                </div>

              </NavLink>

            ))

          ) : (

            <div className="no-search-result">

              No products found.

            </div>

          )}

        </div>

      )}
            {/* ========================= */}
      {/* BOTTOM NAVIGATION */}
      {/* ========================= */}

      <nav className="navbar-bottom">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/shop"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Shop
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Categories
        </NavLink>

        <NavLink
          to="/deals"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Deals
        </NavLink>

       
    

        <NavLink
          to="/flash-sale"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Flash Sale
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/become-seller"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Become Seller
        </NavLink>

      </nav>

      {/* ========================= */}
      {/* MOBILE DRAWER */}
      {/* ========================= */}

      {menuOpen && (

        <div className="mobile-menu">

          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            onClick={() => setMenuOpen(false)}
          >
            Shop
          </NavLink>

          <NavLink
            to="/products"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </NavLink>

          <NavLink
            to="/categories"
            onClick={() => setMenuOpen(false)}
          >
            Categories
          </NavLink>

          <NavLink
            to="/deals"
            onClick={() => setMenuOpen(false)}
          >
            Deals
          </NavLink>

    

          <NavLink
            to="/flash-sale"
            onClick={() => setMenuOpen(false)}
          >
            Flash Sale
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>

          <NavLink
            to="/become-seller"
            onClick={() => setMenuOpen(false)}
          >
            Become Seller
          </NavLink>

          <hr />

          {!isLoggedIn ? (

            <>

              <NavLink
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </NavLink>

            </>

          ) : (

            <>

              <NavLink
                to="/profile"
                onClick={() => setMenuOpen(false)}
              >
                My Profile
              </NavLink>

              <NavLink
                to="/orders"
                onClick={() => setMenuOpen(false)}
              >
                My Orders
              </NavLink>

              <NavLink
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
              >
                Wishlist
              </NavLink>

              <button
                className="logout-button mobile-logout"
              >
                Logout
              </button>

            </>

          )}

        </div>

      )}

    </header>

  );

}

export default Navbar;