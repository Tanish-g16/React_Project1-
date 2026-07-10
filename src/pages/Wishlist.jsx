import { Link } from "react-router-dom";
import {
  FaHeart,
  FaTrash,
  FaShoppingCart,
} from "react-icons/fa";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

import "../css/wishlist.css";

function Wishlist() {

  const {
    wishlist,
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <section className="empty-wishlist">

        <FaHeart className="wishlist-icon" />

        <h1>Your Wishlist is Empty</h1>

        <p>
          Save your favourite products here.
        </p>

        <Link
          to="/shop"
          className="wishlist-shop-btn"
        >
          Continue Shopping
        </Link>

      </section>
    );
  }

  return (

    <section className="wishlist-page">

      <h1 className="wishlist-title">

        My Wishlist

      </h1>

      <div className="wishlist-grid">

        {wishlist.map((product) => (

          <div
            className="wishlist-card"
            key={product.id}
          >

            <Link
              to={`/product/${product.id}`}
            >

              <img
                src={product.image}
                alt={product.name}
              />

            </Link>

            <div className="wishlist-info">

              <span className="wishlist-brand">

                {product.brand}

              </span>

              <h3>

                {product.name}

              </h3>

              <div className="wishlist-price">

                <span className="new-price">

                  ₹{product.price.toLocaleString()}

                </span>

                <span className="old-price">

                  ₹{product.oldPrice.toLocaleString()}

                </span>

              </div>

              <div className="wishlist-buttons">

                <button
                  className="wishlist-cart-btn"
                  onClick={() =>
                    addToCart(product)
                  }
                >

                  <FaShoppingCart />

                  Add To Cart

                </button>

                <button
                  className="wishlist-remove-btn"
                  onClick={() =>
                    removeFromWishlist(
                      product.id
                    )
                  }
                >

                  <FaTrash />

                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Wishlist;