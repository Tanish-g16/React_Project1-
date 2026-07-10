import Navbar from "../components/Navbar";
import ProductDetails from "./ProductDetails";
import Footer from "../components/Footer";
function Products() {
  return (
    <main className="products-page">
        <Navbar/>
      <ProductDetails/>
      <Footer/>
    </main>
  );
}

export default Products;