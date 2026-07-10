import "../css/featuredProducts.css";
import { FaHeart, FaStar, FaShoppingCart } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹1,999",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1580894908361-967195033215"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹2,499",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: "₹899",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: "₹1,299",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  }
];

function FeaturedProducts() {
  return (
    <section className="featured">

      <div className="featured__header">
        <h2>Featured Products</h2>
        <p>Top trending products just for you</p>
      </div>

      <div className="featured__grid">

        {products.map((item) => (
          <div key={item.id} className="product-card">

            <div className="product-image">
              <img src={item.image} alt={item.name} />
              <button className="wishlist">
                <FaHeart />
              </button>
            </div>

            <div className="product-info">
              <h3>{item.name}</h3>

              <div className="rating">
                <FaStar /> {item.rating}
              </div>

              <div className="bottom">
                <span className="price">{item.price}</span>
                <button className="cart-btn">
                  <FaShoppingCart />
                </button>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FeaturedProducts;