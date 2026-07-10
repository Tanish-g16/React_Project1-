import { useState } from "react";
import {
  FaStore,
  FaChartLine,
  FaTruck,
  FaRupeeSign,
  FaShieldAlt,
  FaUsers,
  FaBoxOpen,
  FaHandshake,
  FaArrowRight,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import "../css/becomeSeller.css";

function BecomeSeller() {

  const [seller, setSeller] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    category: "",
  });

  const handleChange = (e) => {

    setSeller({
      ...seller,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Seller registration submitted successfully!");

  };

  const benefits = [

    {
      icon: <FaUsers />,
      title: "Millions of Customers",
      desc: "Reach customers across India with your products."
    },

    {
      icon: <FaTruck />,
      title: "Fast Logistics",
      desc: "Reliable nationwide delivery network."
    },

    {
      icon: <FaShieldAlt />,
      title: "Secure Payments",
      desc: "Receive secure and timely payouts."
    },

    {
      icon: <FaChartLine />,
      title: "Business Growth",
      desc: "Powerful analytics and marketing tools."
    }

  ];

  return (
    <>
    <Navbar/>

<section className="seller-page">

{/* HERO */}

<section className="seller-hero">

<div className="seller-overlay">

<h1>

Start Selling on JTG Enterprises

</h1>

<p>

Grow your business by reaching thousands
of customers across India.

</p>

<a href="#register">

Become a Seller

<FaArrowRight />

</a>

</div>

</section>

{/* STATS */}

<section className="seller-stats">

<div className="container seller-stat-grid">

<div className="seller-stat">

<h2>

50K+

</h2>

<p>

Customers

</p>

</div>

<div className="seller-stat">

<h2>

10K+

</h2>

<p>

Products

</p>

</div>

<div className="seller-stat">

<h2>

500+

</h2>

<p>

Trusted Sellers

</p>

</div>

<div className="seller-stat">

<h2>

99%

</h2>

<p>

Customer Satisfaction

</p>

</div>

</div>

</section>

{/* BENEFITS */}

<section className="seller-benefits container">

<h2>

Why Sell With Us?

</h2>

<p className="section-subtitle">

Everything you need to build and grow your online business.

</p>

<div className="benefit-grid">

{

benefits.map((item,index)=>(

<div
className="benefit-card"
key={index}
>

<div className="benefit-icon">

{item.icon}

</div>

<h3>

{item.title}

</h3>

<p>

{item.desc}

</p>

</div>

))

}

</div>

</section>

{/* REGISTER */}

<section
className="seller-register container"
id="register"
>

<div className="register-left">

<h2>

Become Our Seller Partner

</h2>

<p>

Complete the registration form to begin
selling on JTG Enterprises.

</p>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Full Name"
name="name"
value={seller.name}
onChange={handleChange}
required
/>

<input
type="text"
placeholder="Business Name"
name="business"
value={seller.business}
onChange={handleChange}
required
/>

<input
type="email"
placeholder="Email Address"
name="email"
value={seller.email}
onChange={handleChange}
required
/>

<input
type="text"
placeholder="Phone Number"
name="phone"
value={seller.phone}
onChange={handleChange}
required
/>

<select
name="category"
value={seller.category}
onChange={handleChange}
required
>

<option value="">

Select Product Category

</option>

<option>

Electronics

</option>

<option>

Fashion

</option>

<option>

Home & Kitchen

</option>

<option>

Furniture

</option>

<option>

Beauty

</option>

<option>

Groceries

</option>

</select>

<button type="submit">

Register Now

</button>

</form>

</div>

<div className="register-right">

<img

src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"

alt="Seller"

 />

</div>

</section>
      {/* EARNINGS CALCULATOR */}

      <section className="earnings-section">

        <div className="container">

          <h2>Estimate Your Earnings</h2>

          <p className="section-subtitle">
            See how your business can grow by selling on JTG Enterprises.
          </p>

          <div className="earning-cards">

            <div className="earning-card">

              <FaRupeeSign />

              <h3>Monthly Sales</h3>

              <h1>₹2,50,000</h1>

              <p>Estimated revenue from online sales.</p>

            </div>

            <div className="earning-card">

              <FaStore />

              <h3>Platform Fees</h3>

              <h1>₹18,000</h1>

              <p>Transparent commission with no hidden charges.</p>

            </div>

            <div className="earning-card">

              <FaChartLine />

              <h3>Estimated Profit</h3>

              <h1>₹2,32,000</h1>

              <p>Grow your business with nationwide reach.</p>

            </div>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="seller-process container">

        <h2>How Selling Works</h2>

        <p className="section-subtitle">
          Start selling in just four simple steps.
        </p>

        <div className="process-grid">

          <div className="process-card">

            <span>01</span>

            <FaStore />

            <h3>Register</h3>

            <p>Create your seller account with business details.</p>

          </div>

          <div className="process-card">

            <span>02</span>

            <FaBoxOpen />

            <h3>List Products</h3>

            <p>Upload products with descriptions, images and pricing.</p>

          </div>

          <div className="process-card">

            <span>03</span>

            <FaTruck />

            <h3>Ship Orders</h3>

            <p>Deliver products using our logistics partners.</p>

          </div>

          <div className="process-card">

            <span>04</span>

            <FaRupeeSign />

            <h3>Get Paid</h3>

            <p>Receive secure payments directly into your account.</p>

          </div>

        </div>

      </section>

      {/* SUCCESS STORIES */}

      <section className="seller-testimonials">

        <div className="container">

          <h2>Seller Success Stories</h2>

          <div className="testimonial-grid">

            <div className="seller-testimonial">

              <p>
                "Within six months our online sales doubled after joining JTG Enterprises."
              </p>

              <h4>— Rahul Electronics</h4>

            </div>

            <div className="seller-testimonial">

              <p>
                "Excellent logistics and timely payments helped us expand our business."
              </p>

              <h4>— Fashion Hub</h4>

            </div>

            <div className="seller-testimonial">

              <p>
                "Simple seller dashboard and amazing customer reach."
              </p>

              <h4>— Home Decor Store</h4>

            </div>

          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="seller-faq container">

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">

          <h3>How much does it cost to become a seller?</h3>

          <p>
            Registration is free. Platform fees are charged only when you make sales.
          </p>

        </div>

        <div className="faq-item">

          <h3>When will I receive my payments?</h3>

          <p>
            Payments are transferred securely according to the payout schedule.
          </p>

        </div>

        <div className="faq-item">

          <h3>Can I sell products from multiple categories?</h3>

          <p>
            Yes. Once verified, you can list products across approved categories.
          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="seller-cta">

        <div className="container">

          <h2>Start Growing Your Business Today</h2>

          <p>
            Join thousands of successful sellers and reach customers across India.
          </p>

          <a href="#register">

            Register as Seller

          </a>

        </div>

      </section>

    </section>
    </>

  );

}

export default BecomeSeller;