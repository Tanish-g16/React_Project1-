import { Link } from "react-router-dom";
import { FaCheckCircle, FaBoxOpen, FaTruck } from "react-icons/fa";
import "../css/orderSuccess.css";

function OrderSuccess() {

  const orderId =
    "JTG" +
    Math.floor(Math.random() * 100000000);

  return (
    <section className="order-success">

      <div className="success-card">

        <FaCheckCircle className="success-icon" />

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with
          <strong> JTG Enterprises.</strong>
        </p>

        <div className="order-id">

          <span>Order ID</span>

          <h3>{orderId}</h3>

        </div>

        <div className="delivery-box">

          <FaTruck />

          <div>

            <h4>Estimated Delivery</h4>

            <p>2 - 5 Business Days</p>

          </div>

        </div>

        <div className="delivery-box">

          <FaBoxOpen />

          <div>

            <h4>Package Status</h4>

            <p>Preparing for Shipment</p>

          </div>

        </div>

        <div className="success-buttons">

          <Link
            to="/orders"
            className="primary-btn"
          >
            View Orders
          </Link>

          <Link
            to="/shop"
            className="secondary-btn"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </section>
  );
}

export default OrderSuccess;