import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Deals from "../components/Deals";
import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";

import FlashSale from "../components/FlashSale";
function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      
      <Deals />

      <Categories />
     <FlashSale/>
      <Footer />
    </>
  );
}

export default Home;