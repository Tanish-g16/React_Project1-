import {
  FaAward,
  FaUsers,
  FaGlobe,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaHandshake,
  FaBullseye,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../css/about.css";

function About() {

  const stats = [
    {
      number: "50K+",
      title: "Happy Customers",
      icon: <FaUsers />,
    },
    {
      number: "10K+",
      title: "Products",
      icon: <FaAward />,
    },
    {
      number: "100+",
      title: "Brands",
      icon: <FaGlobe />,
    },
    {
      number: "24/7",
      title: "Support",
      icon: <FaHeadset />,
    },
  ];

  const features = [
    {
      icon: <FaShippingFast />,
      title: "Fast Delivery",
      desc: "Quick and reliable delivery across India.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Shopping",
      desc: "Safe payments with trusted payment gateways.",
    },
    {
      icon: <FaHandshake />,
      title: "Trusted Sellers",
      desc: "Verified sellers with quality assurance.",
    },
    {
      icon: <FaBullseye />,
      title: "Customer First",
      desc: "We focus on customer satisfaction above everything.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="about-page">

        {/* ================= HERO ================= */}

        <section className="about-hero">

          <div className="about-overlay">

            <h1>
              About <span>JTG Enterprises</span>
            </h1>

            <p>
              Delivering quality products with trust,
              innovation and exceptional customer
              service across India.
            </p>

          </div>

        </section>

        {/* ================= STORY ================= */}

        <section className="about-story container">

          <div className="story-left">

            <span>OUR STORY</span>

            <h2>
              Building India's Trusted Online Shopping Destination
            </h2>

            <p>
              JTG Enterprises was founded with a vision to
              create an online marketplace where customers
              can confidently purchase quality products
              from trusted brands at competitive prices.
            </p>

            <p>
              From electronics and fashion to home
              essentials, groceries, beauty products,
              furniture and accessories, we continuously
              expand our catalog to serve millions of
              customers with convenience and reliability.
            </p>

          </div>

          <div className="story-right">

            <img
              src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1000"
              alt="About JTG Enterprises"
            />

          </div>

        </section>

        {/* ================= STATS ================= */}

        <section className="about-stats">

          <div className="container stats-grid">

            {stats.map((item, index) => (

              <div className="stat-box" key={index}>

                <div className="stat-icon">
                  {item.icon}
                </div>

                <h2>{item.number}</h2>

                <p>{item.title}</p>

              </div>

            ))}

          </div>

        </section>

        {/* ================= WHY CHOOSE US ================= */}

        <section className="why-us container">

          <h2>
            Why Choose JTG Enterprises?
          </h2>

          <p className="section-subtitle">
            We are committed to providing the best
            shopping experience for every customer.
          </p>

          <div className="feature-grid">

            {features.map((feature, index) => (

              <div className="feature-card" key={index}>

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.desc}</p>

              </div>

            ))}

          </div>

        </section>

        {/* ================= MISSION & VISION ================= */}

        <section className="mission-section container">

          <div className="mission-card">

            <h2>Our Mission</h2>

            <p>
              Our mission is to make online shopping
              simple, secure and affordable by offering
              premium quality products, competitive prices
              and outstanding customer support.
            </p>

          </div>

          <div className="mission-card">

            <h2>Our Vision</h2>

            <p>
              To become India's most trusted and
              customer-centric e-commerce platform by
              continuously innovating and delivering
              exceptional shopping experiences.
            </p>

          </div>

        </section>
                {/* ================= JOURNEY ================= */}

        <section className="timeline-section">

          <div className="container">

            <h2 className="section-title">
              Our Journey
            </h2>

            <div className="timeline">

              <div className="timeline-item">

                <span>2023</span>

                <h3>Company Founded</h3>

                <p>
                  Started with a vision to build India's
                  most trusted online marketplace with
                  customer satisfaction as the first priority.
                </p>

              </div>

              <div className="timeline-item">

                <span>2024</span>

                <h3>10,000+ Happy Customers</h3>

                <p>
                  Expanded operations nationwide and
                  successfully delivered thousands of
                  orders with excellent customer reviews.
                </p>

              </div>

              <div className="timeline-item">

                <span>2025</span>

                <h3>100+ Brand Partnerships</h3>

                <p>
                  Collaborated with leading national and
                  international brands to provide genuine
                  products at competitive prices.
                </p>

              </div>

              <div className="timeline-item">

                <span>2026</span>

                <h3>Growing Across India</h3>

                <p>
                  Continuing our journey by offering
                  premium shopping experiences with
                  faster logistics and reliable support.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ================= TEAM ================= */}

        <section className="team-section container">

          <h2 className="section-title">
            Meet Our Leadership
          </h2>

          <p className="section-subtitle">
            Passionate professionals committed to making
            JTG Enterprises a trusted shopping destination.
          </p>

          <div className="team-grid">

            <div className="team-card">

              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Founder"
              />

              <h3>Rahul Sharma</h3>

              <span>Founder & CEO</span>

              <p>
                Leading innovation, customer experience
                and strategic growth.
              </p>

            </div>

            <div className="team-card">

              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Operations Head"
              />

              <h3>Priya Patel</h3>

              <span>Operations Director</span>

              <p>
                Managing logistics, operations and
                nationwide customer satisfaction.
              </p>

            </div>

            <div className="team-card">

              <img
                src="https://randomuser.me/api/portraits/men/52.jpg"
                alt="Technology Head"
              />

              <h3>Amit Verma</h3>

              <span>Chief Technology Officer</span>

              <p>
                Building secure, scalable and innovative
                digital shopping experiences.
              </p>

            </div>

          </div>

        </section>

        {/* ================= TESTIMONIALS ================= */}

        <section className="testimonial-section">

          <div className="container">

            <h2 className="section-title">
              Trusted by Thousands of Customers
            </h2>

            <div className="testimonial-grid">

              <div className="testimonial-card">

                <p>
                  "Fantastic shopping experience.
                  Genuine products, fast delivery
                  and excellent customer service."
                </p>

                <h4>★★★★★</h4>

                <span>Neha Kulkarni</span>

              </div>

              <div className="testimonial-card">

                <p>
                  "Highly recommended. The product
                  quality exceeded my expectations
                  and delivery was incredibly quick."
                </p>

                <h4>★★★★★</h4>

                <span>Akash Mehta</span>

              </div>

              <div className="testimonial-card">

                <p>
                  "JTG Enterprises has become my
                  preferred shopping destination for
                  electronics and fashion."
                </p>

                <h4>★★★★★</h4>

                <span>Sneha Joshi</span>

              </div>

            </div>

          </div>

        </section>

        {/* ================= CTA ================= */}

        <section className="about-cta">

          <div className="container">

            <h2>
              Experience Shopping Like Never Before
            </h2>

            <p>
              Join thousands of satisfied customers
              and discover premium products from
              trusted brands with secure shopping
              and fast nationwide delivery.
            </p>

            <div className="cta-buttons">

              <Link to="/shop" className="shop-btn">
                Start Shopping
              </Link>

              <Link to="/contact" className="contact-btn">
                Contact Us
              </Link>

            </div>

          </div>

        </section>

      </section>

      <Footer />

    </>

  );

}

export default About;