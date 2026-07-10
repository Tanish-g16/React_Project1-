import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCreditCard,
  FaUniversity,
  FaMoneyBillWave,
  FaGooglePay,
  FaTruck,
  FaShieldAlt,
  FaTag,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

import "../css/checkout.css";

function Checkout() {

  const { cart, totalPrice, clearCart } = useCart();

  const shipping = totalPrice > 5000 ? 0 : 99;

  const tax = Math.round(totalPrice * 0.18);

  const grandTotal = totalPrice + shipping + tax;

  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = () => {

    alert("Order Placed Successfully!");

    clearCart();

  };

  return (

    <section className="checkout-page">

      <h1 className="checkout-title">

        Checkout

      </h1>

      <div className="checkout-container">

        {/* LEFT */}

        <div className="checkout-left">

          {/* SHIPPING ADDRESS */}

          <div className="checkout-card">

            <h2>

              <FaMapMarkerAlt />

              Shipping Address

            </h2>

            <div className="checkout-grid">

              <div className="input-box">

                <FaUser />

                <input
                  type="text"
                  placeholder="Full Name"
                  name="fullName"
                  value={address.fullName}
                  onChange={handleChange}
                />

              </div>

              <div className="input-box">

                <FaPhone />

                <input
                  type="text"
                  placeholder="Phone Number"
                  name="phone"
                  value={address.phone}
                  onChange={handleChange}
                />

              </div>

              <div className="input-box full-width">

                <FaEnvelope />

                <input
                  type="email"
                  placeholder="Email Address"
                  name="email"
                  value={address.email}
                  onChange={handleChange}
                />

              </div>

              <div className="input-box full-width">

                <FaMapMarkerAlt />

                <input
                  type="text"
                  placeholder="Street Address"
                  name="address"
                  value={address.address}
                  onChange={handleChange}
                />

              </div>

              <div className="input-box">

                <input
                  type="text"
                  placeholder="City"
                  name="city"
                  value={address.city}
                  onChange={handleChange}
                />

              </div>

              <div className="input-box">

                <input
                  type="text"
                  placeholder="State"
                  name="state"
                  value={address.state}
                  onChange={handleChange}
                />

              </div>

              <div className="input-box">

                <input
                  type="text"
                  placeholder="PIN Code"
                  name="pincode"
                  value={address.pincode}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>

          {/* PAYMENT */}

          <div className="checkout-card">

            <h2>

              <FaCreditCard />

              Payment Method

            </h2>

            <div className="payment-options">

              <label>

                <input
                  type="radio"
                  checked={paymentMethod === "upi"}
                  onChange={() =>
                    setPaymentMethod("upi")
                  }
                />

                <FaGooglePay />

                UPI Payment

              </label>

              <label>

                <input
                  type="radio"
                  checked={paymentMethod === "card"}
                  onChange={() =>
                    setPaymentMethod("card")
                  }
                />

                <FaCreditCard />

                Credit / Debit Card

              </label>

              <label>

                <input
                  type="radio"
                  checked={paymentMethod === "bank"}
                  onChange={() =>
                    setPaymentMethod("bank")
                  }
                />

                <FaUniversity />

                Net Banking

              </label>

              <label>

                <input
                  type="radio"
                  checked={paymentMethod === "cod"}
                  onChange={() =>
                    setPaymentMethod("cod")
                  }
                />

                <FaMoneyBillWave />

                Cash On Delivery

              </label>

            </div>

          </div>
                    {/* ORDER SUMMARY */}

          <div className="checkout-card">

            <h2>

              <FaTag />

              Order Summary

            </h2>

            <div className="checkout-products">

              {cart.length === 0 ? (

                <p>No products in cart.</p>

              ) : (

                cart.map((item) => (

                  <div
                    className="checkout-product"
                    key={item.id}
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="checkout-product-info">

                      <h4>{item.name}</h4>

                      <p>{item.brand}</p>

                      <span>

                        Qty : {item.quantity}

                      </span>

                    </div>

                    <h4>

                      ₹
                      {(
                        item.price *
                        item.quantity
                      ).toLocaleString()}

                    </h4>

                  </div>

                ))

              )}

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="checkout-right">

          <div className="summary-card">

            <h2>Payment Summary</h2>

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

                ₹{grandTotal.toLocaleString()}

              </span>

            </div>

            <div className="coupon-box">

              <input
                type="text"
                placeholder="Enter Coupon Code"
              />

              <button>

                Apply

              </button>

            </div>

            <button
              className="place-order-btn"
              onClick={placeOrder}
            >

              Place Order

            </button>

          </div>

          {/* DELIVERY */}

          <div className="info-card">

            <FaTruck />

            <div>

              <h4>Estimated Delivery</h4>

              <p>

                Delivery within 2–5 Business Days

              </p>

            </div>

          </div>

          {/* SECURITY */}

          <div className="info-card">

            <FaShieldAlt />

            <div>

              <h4>100% Secure Payments</h4>

              <p>

                All transactions are encrypted
                and protected.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Checkout;