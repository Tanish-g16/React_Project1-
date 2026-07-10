import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaSearch,
  FaFilter,
} from "react-icons/fa";

import products from "../data/products";
import "../css/shop.css";
import Navbar from "../components/Navbar";
function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(200000);
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  const categories = [
    "All",
    ...new Set(products.map((item) => item.category)),
  ];

  const brands = [
    "All",
    ...new Set(products.map((item) => item.brand)),
  ];

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (search.trim() !== "") {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      data = data.filter((item) => item.category === category);
    }

    if (brand !== "All") {
      data = data.filter((item) => item.brand === brand);
    }

    data = data.filter((item) => item.price <= maxPrice);

    switch (sortBy) {
      case "price-low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        data.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        data.sort((a, b) => b.rating - a.rating);
        break;

      case "discount":
        data.sort((a, b) => b.discount - a.discount);
        break;

      default:
        break;
    }

    return data;
  }, [search, category, brand, maxPrice, sortBy]);

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;

  const currentProducts = filteredProducts.slice(
    firstIndex,
    lastIndex
  );

  return (<>
  <Navbar/>
    <section className="shop-page">

      {/* HEADER */}

      <div className="shop-header">

        <div>
          <h1>Shop</h1>
          <p>Browse all premium products.</p>
        </div>

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

        </div>

      </div>

      {/* FILTERS */}

      <div className="filters">

        <h3>
          <FaFilter />
          Filters
        </h3>

        <div className="filter-group">

          <label>Category</label>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setCurrentPage(1);
            }}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

        </div>

        <div className="filter-group">

          <label>Brand</label>

          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setCurrentPage(1);
            }}
          >
            {brands.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </div>

        <div className="filter-group">

          <label>Sort By</label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-low">
              Price Low → High
            </option>

            <option value="price-high">
              Price High → Low
            </option>

            <option value="rating">
              Highest Rating
            </option>

            <option value="discount">
              Biggest Discount
            </option>

          </select>

        </div>

        <div className="filter-group">

          <label>

            Max Price :
            <strong>
              ₹{maxPrice.toLocaleString()}
            </strong>

          </label>

          <input
            type="range"
            min="1000"
            max="200000"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(Number(e.target.value))
            }
          />

        </div>

      </div>

      {/* PRODUCT GRID */}

      <div className="shop-grid">

        {currentProducts.map((product) => (

          <div
            key={product.id}
            className="shop-card"
          >

            <div className="discount-badge">
              {product.discount}% OFF
            </div>

            <button className="wishlist-btn">
              <FaHeart />
            </button>

            <Link to={`/product/${product.id}`}>

              <img
                src={product.image}
                alt={product.name}
              />

            </Link>

            <div className="shop-info">

              <span className="brand">
                {product.brand}
              </span>

              <h3>{product.name}</h3>

              <div className="rating">

                <FaStar />

                {product.rating}

                <small>
                  ({product.reviews})
                </small>

              </div>

              <div className="price">

                <span className="new-price">
                  ₹{product.price.toLocaleString()}
                </span>

                <span className="old-price">
                  ₹{product.oldPrice.toLocaleString()}
                </span>

              </div>

              <button className="cart-btn">

                <FaShoppingCart />

                Add to Cart

              </button>

            </div>

          </div>

        ))}
              </div>

      {/* EMPTY STATE */}

      {filteredProducts.length === 0 && (
        <div className="empty-products">

          <h2>No Products Found</h2>

          <p>
            Try changing the search keyword or filters.
          </p>

        </div>
      )}

      {/* PAGINATION */}

      {filteredProducts.length > 0 && (

        <div className="pagination">

          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((prev) => prev - 1)
            }
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => (

              <button
                key={index + 1}
                className={
                  currentPage === index + 1
                    ? "active-page"
                    : ""
                }
                onClick={() =>
                  setCurrentPage(index + 1)
                }
              >
                {index + 1}
              </button>

            )
          )}

          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) => prev + 1)
            }
          >
            Next
          </button>

        </div>

      )}

      {/* RESULTS */}

      <div className="shop-results">

        Showing

        <strong>
          {" "}
          {currentProducts.length}
          {" "}
        </strong>

        of

        <strong>
          {" "}
          {filteredProducts.length}
          {" "}
        </strong>

        Products

      </div>

    </section>
  </>);
}

export default Shop;