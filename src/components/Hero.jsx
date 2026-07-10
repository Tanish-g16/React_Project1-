import "../css/hero.css";
import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      {/* LEFT CONTENT */}
      <div className="hero__content">

        <p className="hero__tag">🔥 Big Deals of the Day</p>

        <h1 className="hero__title">
          Shop Smarter with <br />
          <span>JTG Enterprises</span>
        </h1>

        <p className="hero__subtitle">
          Discover top electronics, fashion, and lifestyle products at unbeatable prices.
          Fast delivery, trusted quality, and best offers in one place.
        </p>

        {/* CTA BUTTONS */}
        <div className="hero__buttons">

          <button className="btn primary">
            Shop Now <FaArrowRight />
          </button>

          <button className="btn secondary">
            Explore Categories
          </button>

        </div>

        {/* STATS */}
        <div className="hero__stats">
          <div>
            <h3>10K+</h3>
            <p>Products</p>
          </div>

          <div>
            <h3>5K+</h3>
            <p>Customers</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>Support</p>
          </div>
        </div>

      </div>

      {/* RIGHT VISUAL */}
      <div className="hero__visual">

        <div className="floating-card card1">🔥 50% OFF</div>
        <div className="floating-card card2">⚡ Fast Delivery</div>
        <div className="floating-card card3">💎 Premium Quality</div>

        <div className="hero__image">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f"
            alt="hero product"
          />
        </div>

      </div>

    </section>
  );
}

export default Hero;