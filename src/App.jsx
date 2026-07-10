import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import OrderSuccess from "./pages/OrderSuccess";
import Profile from "./pages/Profile";
import Shop from "./pages/Shop";
import BecomeSeller from "./pages/BecomeSeller";
import ProductDetails from "./pages/ProductDetails";
import DealsPage from "./pages/Deals";
import CategoriesPage from "./pages/Categories";
import FlashSale from "./pages/FlashSale";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/orders/:id" element={<OrderDetails />} />
      <Route path="/order-success" element={<OrderSuccess />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/deals" element={<DealsPage />} />
  <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/become-seller" element={<BecomeSeller />} />
      <Route path="/flash-sale" element={<FlashSale/>}/>
 
    </Routes>
  );
}

export default App;