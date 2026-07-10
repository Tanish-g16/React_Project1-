import { Link } from "react-router-dom";
import {
  FaTrash,
  FaMinus,
  FaPlus,
  FaShoppingCart,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

import "../css/cart.css";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart();

  const shipping = totalPrice > 5000 ? 0 : 99;

  const tax = Math.round(totalPrice * 0.18);

  const grandTotal = totalPrice + shipping + tax;

  if (cart.length === 0) {
    return (
      <section className="empty-cart">

        <FaShoppingCart className="empty-icon" />

        <h1>Your Cart is Empty</h1>

        <p>
          Looks like you haven't added any products yet.
        </p>

        <Link to="/shop" className="continue-shopping">
          Continue Shopping
        </Link>

      </section>
    );
  }

  return (
    <section className="cart-page">

      <h1 className="cart-title">
        Shopping Cart
      </h1>

      <div className="cart-container">

        {/* LEFT */}

        <div className="cart-items">

          {cart.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-details">

                <h2>{item.name}</h2>

                <p>{item.brand}</p>

                <h3>
                  ₹{item.price.toLocaleString()}
                </h3>

                <div className="quantity">

                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    <FaMinus />
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    <FaPlus />
                  </button>

                </div>

              </div>

              <div className="cart-right">

                <h2>
                  ₹
                  {(
                    item.price *
                    item.quantity
                  ).toLocaleString()}
                </h2>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  <FaTrash />

                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>

        {/* ORDER SUMMARY */}

        <div className="order-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">

            <span>Subtotal</span>

            <span>
              ₹{totalPrice.toLocaleString()}
            </span>

          </div>

          <div className="summary-row">

            <span>Shipping</span>

            <span>

              {shipping === 0
                ? "FREE"
                : `₹${shipping}`}

            </span>

          </div>

          <div className="summary-row">

            <span>GST (18%)</span>

            <span>
              ₹{tax.toLocaleString()}
            </span>

          </div>

          <hr />

          <div className="summary-total">

            <span>Total</span>

            <span>
              ₹
              {grandTotal.toLocaleString()}
            </span>

          </div>

          <Link
            to="/checkout"
            className="checkout-btn"
          >
            Proceed to Checkout
          </Link>
                    <div className="secure-checkout">

            <h4>Why Shop With Us?</h4>

            <ul>

              <li>✅ 100% Secure Payments</li>

              <li>🚚 Free Delivery on Orders Above ₹5,000</li>

              <li>🔄 7 Days Easy Returns</li>

              <li>🛡️ Genuine Products with Warranty</li>

            </ul>

          </div>

          <div className="payment-methods">

            <h4>Accepted Payment Methods</h4>

            <p>
              UPI • Credit Card • Debit Card • Net Banking •
              Cash on Delivery
            </p>

          </div>

        </div>

      </div>

      {/* CART FOOTER */}

      <div className="cart-footer">

        <Link
          to="/shop"
          className="continue-btn"
        >
          ← Continue Shopping
        </Link>

        <button
          className="checkout-btn mobile-checkout"
        >
          Proceed to Checkout
        </button>

      </div>

    </section>
  );
}

export default Cart;