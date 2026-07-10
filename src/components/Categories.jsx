import { FaArrowRight } from "react-icons/fa";
import "../css/categories.css";

const categories = [
  {
    id: 1,
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
  },
  {
    id: 2,
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500",
  },
  {
    id: 3,
    name: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
  },
  {
    id: 4,
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
  },
  {
    id: 5,
    name: "Sports",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500",
  },
  {
    id: 6,
    name: "Groceries",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
  },
  {
    id: 7,
    name: "Books",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    id: 8,
    name: "Furniture",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
  },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="container">

        <div className="section-header">
          <div>
            <span className="section-tag">SHOP BY CATEGORY</span>
            <h2>Popular Categories</h2>
          </div>

          <button className="view-all-btn">
            View All <FaArrowRight />
          </button>
        </div>

        <div className="categories-grid">
          {categories.map((item) => (
            <div className="category-card" key={item.id}>
              <div className="category-image">
                <img src={item.image} alt={item.name} />
              </div>

              <h3>{item.name}</h3>

              <button>
                Explore
                <FaArrowRight />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;