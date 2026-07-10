import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPaperPlane,
} from "react-icons/fa";

import "../css/contact.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  };

  return (
<>
    <Navbar />
<section className="contact-page">

{/* HERO */}

<section className="contact-hero">

<div className="contact-overlay">

<h1>Contact Us</h1>

<p>

We're here to help. Reach out to us anytime.

</p>

</div>

</section>

<div className="contact-container">

{/* LEFT */}

<div className="contact-info">

<h2>

Get In Touch

</h2>

<p>

Need assistance with your order or have a
business enquiry? We'd love to hear from you.

</p>

<div className="info-card">

<FaMapMarkerAlt />

<div>

<h4>Office Address</h4>

<p>

JTG Enterprises

Pune, Maharashtra, India

</p>

</div>

</div>

<div className="info-card">

<FaPhoneAlt />

<div>

<h4>Phone</h4>

<p>

+91 9876543210

</p>

</div>

</div>

<div className="info-card">

<FaEnvelope />

<div>

<h4>Email</h4>

<p>

support@jtgenterprises.com

</p>

</div>

</div>

<div className="info-card">

<FaClock />

<div>

<h4>Working Hours</h4>

<p>

Monday - Saturday

9:00 AM - 7:00 PM

</p>

</div>

</div>

<div className="social-icons">

<a href="#">

<FaFacebookF />

</a>

<a href="#">

<FaInstagram />

</a>

<a href="#">

<FaLinkedinIn />

</a>

<a href="#">

<FaTwitter />

</a>

</div>

</div>

{/* RIGHT */}

<div className="contact-form-card">

<h2>

Send a Message

</h2>

<form onSubmit={handleSubmit}>

<div className="input-group">

<input
type="text"
name="name"
placeholder="Full Name"
value={form.name}
onChange={handleChange}
required
/>

<input
type="email"
name="email"
placeholder="Email Address"
value={form.email}
onChange={handleChange}
required
/>

</div>

<input
type="text"
name="subject"
placeholder="Subject"
value={form.subject}
onChange={handleChange}
required
/>

<textarea
rows="7"
name="message"
placeholder="Write your message..."
value={form.message}
onChange={handleChange}
required
/>

<button type="submit">

<FaPaperPlane />

Send Message

</button>

</form>

</div>

</div>
      {/* MAP */}

      <section className="map-section">

        <h2>Visit Our Office</h2>

        <div className="map-placeholder">

          <iframe
            title="JTG Enterprises Location"
            src="https://www.google.com/maps?q=Pune,Maharashtra&output=embed"
            loading="lazy"
          ></iframe>

        </div>

      </section>

      {/* SUPPORT */}

      <section className="support-section">

        <h2>Customer Support</h2>

        <div className="support-grid">

          <div className="support-card">

            <FaPhoneAlt />

            <h3>Call Support</h3>

            <p>

              Speak directly with our customer
              support executives.

            </p>

            <span>+91 9876543210</span>

          </div>

          <div className="support-card">

            <FaEnvelope />

            <h3>Email Support</h3>

            <p>

              Send us your questions anytime and
              we'll respond as quickly as possible.

            </p>

            <span>

              support@jtgenterprises.com

            </span>

          </div>

          <div className="support-card">

            <FaPaperPlane />

            <h3>Live Assistance</h3>

            <p>

              Chat with our support team during
              business hours.

            </p>

            <button>

              Start Chat

            </button>

          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="faq-preview">

        <h2>Frequently Asked Questions</h2>

        <div className="faq-list">

          <div className="faq-item">

            <h4>

              How can I track my order?

            </h4>

            <p>

              Visit the My Orders page to check the
              latest delivery status of your order.

            </p>

          </div>

          <div className="faq-item">

            <h4>

              What payment methods are accepted?

            </h4>

            <p>

              We support UPI, Credit Cards,
              Debit Cards, Net Banking and
              Cash on Delivery.

            </p>

          </div>

          <div className="faq-item">

            <h4>

              What is the return policy?

            </h4>

            <p>

              Most products can be returned
              within 7 days, subject to the
              seller's return policy.

            </p>

          </div>

        </div>

      </section>

      {/* NEWSLETTER */}

      <section className="newsletter-section">

        <h2>

          Stay Updated

        </h2>

        <p>

          Subscribe to receive exclusive offers,
          new arrivals and exciting discounts.

        </p>

        <div className="newsletter-box">

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>

            Subscribe

          </button>

        </div>

      </section>

    </section>
    <Footer/>
</>
  );

}

export default Contact;