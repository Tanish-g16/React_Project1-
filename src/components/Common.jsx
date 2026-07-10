import "../css/categories.css";

const categories = [
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1521334884684-d80222895322"
  },
  {
    name: "Home Decor",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858"
  },
  {
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
  },
  {
    name: "Sports",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b"
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  }
];

function Categories() {
  return (
    <section className="categories">

      <div className="categories__header">
        <h2>Shop by Categories</h2>
        <p>Explore products by your interest</p>
      </div>

      <div className="categories__grid">

        {categories.map((cat, index) => (
          <div key={index} className="category-card">

            <div className="category-image">
              <img src={cat.image} alt={cat.name} />
            </div>

            <h3>{cat.name}</h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Categories;