import { Link } from "react-router-dom";
import {
  FaBox,
  FaTruck,
  FaCheckCircle,
  FaClock,
  FaDownload,
  FaEye,
  FaShoppingCart,
} from "react-icons/fa";

import "../css/orders.css";

function Orders() {

  const orders = [

    {
      id:"JTG100245",
      product:"Apple iPhone 16 Pro Max",
      image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
      price:129999,
      quantity:1,
      status:"Delivered",
      date:"28 June 2026"
    },

    {
      id:"JTG100246",
      product:"Nike Air Max Shoes",
      image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      price:8999,
      quantity:2,
      status:"Processing",
      date:"30 June 2026"
    },

    {
      id:"JTG100247",
      product:"Sony WH-1000XM6 Headphones",
      image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      price:24999,
      quantity:1,
      status:"Shipped",
      date:"1 July 2026"
    }

  ];

  return (

<section className="orders-page">

<div className="orders-banner">

<h1>My Orders</h1>

<p>

Track all your purchases in one place

</p>

</div>

<div className="orders-container">

<div className="order-summary">

<div className="summary-box">

<FaBox />

<h2>18</h2>

<p>Total Orders</p>

</div>

<div className="summary-box">

<FaTruck />

<h2>4</h2>

<p>In Transit</p>

</div>

<div className="summary-box">

<FaCheckCircle />

<h2>12</h2>

<p>Delivered</p>

</div>

<div className="summary-box">

<FaClock />

<h2>2</h2>

<p>Pending</p>

</div>

</div>

<div className="orders-list">

{

orders.map((order)=>(

<div
className="order-card"
key={order.id}
>

<img
src={order.image}
alt={order.product}
/>

<div className="order-details">

<h3>

{order.product}

</h3>

<p>

Order ID :
<strong>

{order.id}

</strong>

</p>

<p>

Ordered :
{order.date}

</p>

<p>

Quantity :
{order.quantity}

</p>

<h2>

₹{order.price.toLocaleString()}

</h2>

</div>

<div className="order-status">

<span
className={
order.status.toLowerCase()
}
>

{order.status}

</span>
                <div className="order-actions">

                  <Link
                    to={`/orders/${order.id}`}
                    className="order-btn primary-btn"
                  >
                    <FaEye />
                    View Details
                  </Link>

                  <button className="order-btn secondary-btn">
                    <FaDownload />
                    Invoice
                  </button>

                  <button className="order-btn buy-btn">
                    <FaShoppingCart />
                    Buy Again
                  </button>

                </div>

              </div>

            </div>

          ))

          }

        </div>

        {/* EMPTY STATE */}

        {orders.length === 0 && (

          <div className="empty-orders">

            <FaBox className="empty-icon" />

            <h2>No Orders Yet</h2>

            <p>

              Looks like you haven't placed any
              orders yet.

            </p>

            <Link
              to="/shop"
              className="shop-now-btn"
            >

              Continue Shopping

            </Link>

          </div>

        )}

      </div>

    </section>

  );

}

export default Orders;