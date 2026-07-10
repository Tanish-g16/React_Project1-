import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

// Pages
import FlashSale from "./pages/FlashSale";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Wishlist from "../pages/Wishlist";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import Orders from "../pages/Orders";
import Checkout from "../pages/Checkout";
import Contact from "../pages/Contact";
import About from "../pages/About";
import NotFound from "../pages/NotFound";
import Brands from "../pages/Brands";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Website Layout */}
        <Route path="/" element={<MainLayout />}>
import FlashSale from "../pages/FlashSale";

<Route path="/flash-sale" element={<FlashSale />} />
          {/* Home */}
          <Route index element={<Home />} />

          {/* Shop */}
          <Route path="shop" element={<Shop />} />

          {/* Product Details */}
          <Route path="product/:id" element={<ProductDetails />} />

          {/* Cart */}
          <Route path="cart" element={<Cart />} />

          {/* Wishlist */}
          <Route path="wishlist" element={<Wishlist />} />

          {/* Checkout */}
          <Route path="checkout" element={<Checkout />} />

          {/* User */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<Orders />} />

          {/* Company */}
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
<Route path="brands" element={<Brands/>}/>
          {/* 404 */}
          <Route path="*" element={<NotFound />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;