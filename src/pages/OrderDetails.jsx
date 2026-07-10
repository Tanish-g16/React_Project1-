import {
  FaBox,
  FaTruck,
  FaShippingFast,
  FaHome,
  FaCheckCircle,
  FaDownload,
  FaUndo,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

import "../css/orderDetails.css";

function OrderDetails() {

  const order = {

    id: "#JTG45872619",

    date: "02 July 2026",

    payment: "UPI",

    status: "Shipped",

    total: "₹84,999",

    subtotal: "₹82,999",

    shipping: "FREE",

    tax: "₹2,000",

    product: {

      name: "Apple iPhone 16 Pro Max (256GB)",

      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900",

      price: "₹82,999",

      qty: 1,

    },

    shippingAddress: {

      name: "Tanish Gadakh",

      phone: "+91 9876543210",

      address:
        "Shivajinagar, Pune, Maharashtra, India - 411005",

    },

  };

  return (

<section className="order-details-page">

{/* HERO */}

<section className="order-hero">

<div className="overlay">

<h1>

Order Details

</h1>

<p>

Track your order and manage purchases.

</p>

</div>

</section>

<div className="container">

{/* HEADER */}

<div className="order-header">

<div>

<h2>

Order {order.id}

</h2>

<p>

Placed on {order.date}

</p>

</div>

<div className="status">

{order.status}

</div>

</div>

{/* TIMELINE */}

<div className="timeline">

<div className="step active">

<FaBox />

<span>Ordered</span>

</div>

<div className="line active"></div>

<div className="step active">

<FaTruck />

<span>Packed</span>

</div>

<div className="line active"></div>

<div className="step active">

<FaShippingFast />

<span>Shipped</span>

</div>

<div className="line"></div>

<div className="step">

<FaHome />

<span>Out for Delivery</span>

</div>

<div className="line"></div>

<div className="step">

<FaCheckCircle />

<span>Delivered</span>

</div>

</div>

{/* PRODUCT */}

<div className="product-card">

<img
src={order.product.image}
alt={order.product.name}
/>

<div className="product-info">

<h2>

{order.product.name}

</h2>

<p>

Price : {order.product.price}

</p>

<p>

Quantity : {order.product.qty}

</p>

<p>

Status : {order.status}

</p>

<div className="buttons">

<button>

<FaShoppingCart />

Buy Again

</button>

<button>

<FaUndo />

Return

</button>

<button>

<FaStar />

Review

</button>

</div>

</div>

</div>
      {/* SHIPPING & PAYMENT */}

      <div className="details-grid">

        {/* SHIPPING ADDRESS */}

        <div className="detail-card">

          <h3>Shipping Address</h3>

          <p><strong>{order.shippingAddress.name}</strong></p>

          <p>{order.shippingAddress.phone}</p>

          <p>{order.shippingAddress.address}</p>

        </div>

        {/* PAYMENT DETAILS */}

        <div className="detail-card">

          <h3>Payment Details</h3>

          <div className="detail-row">
            <span>Payment Method</span>
            <span>{order.payment}</span>
          </div>

          <div className="detail-row">
            <span>Payment Status</span>
            <span className="paid">Paid</span>
          </div>

          <div className="detail-row">
            <span>Transaction ID</span>
            <span>TXN784512369</span>
          </div>

          <div className="detail-row">
            <span>Invoice</span>

            <button className="invoice-btn">

              <FaDownload />

              Download

            </button>

          </div>

        </div>

      </div>

      {/* ORDER SUMMARY */}

      <div className="summary-card">

        <h2>Order Summary</h2>

        <div className="summary-row">

          <span>Subtotal</span>

          <span>{order.subtotal}</span>

        </div>

        <div className="summary-row">

          <span>Shipping</span>

          <span>{order.shipping}</span>

        </div>

        <div className="summary-row">

          <span>GST</span>

          <span>{order.tax}</span>

        </div>

        <div className="summary-row total">

          <span>Total Paid</span>

          <span>{order.total}</span>

        </div>

      </div>

      {/* DELIVERY INFORMATION */}

      <div className="delivery-card">

        <h2>Delivery Information</h2>

        <div className="delivery-grid">

          <div>

            <h4>Courier Partner</h4>

            <p>Blue Dart Express</p>

          </div>

          <div>

            <h4>Tracking ID</h4>

            <p>BD45872619845</p>

          </div>

          <div>

            <h4>Estimated Delivery</h4>

            <p>05 July 2026</p>

          </div>

          <div>

            <h4>Delivery Type</h4>

            <p>Express Delivery</p>

          </div>

        </div>

      </div>

      {/* HELP SECTION */}

      <div className="help-card">

        <h2>Need Help?</h2>

        <p>

          Facing an issue with your order?
          Contact our support team or start a live chat.

        </p>

        <div className="help-buttons">

          <button>

            Contact Support

          </button>

          <button>

            Live Chat

          </button>

        </div>

      </div>

    </div>

</section>

  );

}

export default OrderDetails;