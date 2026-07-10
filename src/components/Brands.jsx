import {
  FaApple,
  FaGoogle,
  FaArrowRight,
  FaCheckCircle,
  FaStar,
  FaLaptop,
} from "react-icons/fa";

import {
  SiSamsung,
  SiSony,
  SiDell,
  SiHp,
  SiAsus,
  SiLenovo,
  SiLg,
  SiXiaomi,
  SiAcer,
  SiMsi,
} from "react-icons/si";

import "../css/brands.css";

function Brands() {

  const brands = [

    {
      id: 1,
      name: "Apple",
      icon: <FaApple />,
      category: "Premium Electronics",
      products: "250+ Products",
      offer: "Up to 25% OFF",
      description:
        "Discover iPhone, MacBook, iPad, Apple Watch and AirPods.",
    },

    {
      id: 2,
      name: "Samsung",
      icon: <SiSamsung />,
      category: "Smart Devices",
      products: "320+ Products",
      offer: "Up to 35% OFF",
      description:
        "Galaxy smartphones, TVs, refrigerators and smart home devices.",
    },

    {
      id: 3,
      name: "Sony",
      icon: <SiSony />,
      category: "Entertainment",
      products: "180+ Products",
      offer: "Up to 40% OFF",
      description:
        "Premium headphones, cameras, PlayStation and televisions.",
    },

    {
      id: 4,
      name: "Dell",
      icon: <SiDell />,
      category: "Laptops",
      products: "210+ Products",
      offer: "Up to 30% OFF",
      description:
        "Professional laptops, gaming desktops and monitors.",
    },

    {
      id: 5,
      name: "HP",
      icon: <SiHp />,
      category: "Computers",
      products: "190+ Products",
      offer: "Up to 28% OFF",
      description:
        "Laptops, printers and accessories for work and study.",
    },

    {
      id: 6,
      name: "ASUS",
      icon: <SiAsus />,
      category: "Gaming",
      products: "160+ Products",
      offer: "Up to 32% OFF",
      description:
        "ROG gaming laptops and creator series devices.",
    },

    {
      id: 7,
      name: "Lenovo",
      icon: <SiLenovo />,
      category: "Business",
      products: "200+ Products",
      offer: "Up to 26% OFF",
      description:
        "ThinkPad, Legion and IdeaPad collections.",
    },

    {
      id: 8,
      name: "LG",
      icon: <SiLg />,
      category: "Home Appliances",
      products: "170+ Products",
      offer: "Up to 38% OFF",
      description:
        "Smart TVs, washing machines and premium appliances.",
    },

    {
      id: 9,
      name: "Google",
      icon: <FaGoogle />,
      category: "Smartphones",
      products: "90+ Products",
      offer: "Up to 22% OFF",
      description:
        "Pixel smartphones, Pixel Buds and Nest smart devices.",
    },

    {
      id: 10,
      name: "Xiaomi",
      icon: <SiXiaomi />,
      category: "Electronics",
      products: "260+ Products",
      offer: "Up to 45% OFF",
      description:
        "Smartphones, smart TVs and AIoT ecosystem.",
    },

    {
      id: 11,
      name: "Acer",
      icon: <SiAcer />,
      category: "Computers",
      products: "140+ Products",
      offer: "Up to 33% OFF",
      description:
        "Gaming laptops and productivity devices.",
    },

    {
      id: 12,
      name: "MSI",
      icon: <SiMsi />,
      category: "Gaming",
      products: "110+ Products",
      offer: "Up to 36% OFF",
      description:
        "Gaming laptops, graphics cards and accessories.",
    }

  ];

  return (

<section className="brands-page">

{/* HERO */}

<section className="brands-hero">

<div className="hero-left">

<span className="hero-tag">

⭐ Premium Brand Collection

</span>

<h1>

Shop From The World's Best Brands

</h1>

<p>

Explore premium collections from Apple,
Samsung, Sony, Dell, ASUS, Lenovo,
LG, HP and many more with exclusive offers.

</p>

<button>

Explore Collection

<FaArrowRight />

</button>

</div>

<div className="hero-right">

<div className="hero-box">

<div className="hero-icon">

<FaLaptop />

</div>

<h2>

50+

</h2>

<p>

Global Premium Brands

</p>

<div className="hero-rating">

<FaStar />

4.9 / 5 Customer Rating

</div>

</div>

</div>

</section>

{/* BRANDS */}

<section className="brands-list">

<h2>

Featured Brands

</h2>

<div className="brands-grid">

{

brands.map((brand)=>(

<div
className="brand-card"
key={brand.id}
>

<div className="brand-icon">

{brand.icon}

</div>

<span className="brand-category">

{brand.category}

</span>

<h3>

{brand.name}

</h3>

<p>

{brand.description}

</p>

<div className="brand-footer">

<div>

<strong>

{brand.products}

</strong>

<small>

Products

</small>

</div>

<div>

<strong>

{brand.offer}

</strong>

<small>

Offers

</small>

</div>

</div>

<button>

Explore Brand

<FaArrowRight />

</button>

</div>

))

}

</div>

</section>
{/* TRENDING COLLECTIONS */}

<section className="trending-section">

<h2>

🔥 Trending Brand Collections

</h2>

<div className="trending-grid">

<div className="trending-card">

<h3>

Apple Ecosystem

</h3>

<p>

iPhone • MacBook • iPad • Apple Watch • AirPods

</p>

<button>

View Collection

<FaArrowRight/>

</button>

</div>

<div className="trending-card">

<h3>

Samsung Galaxy

</h3>

<p>

Galaxy S • Galaxy Fold • Galaxy Watch • Galaxy Buds

</p>

<button>

View Collection

<FaArrowRight/>

</button>

</div>

<div className="trending-card">

<h3>

Gaming Zone

</h3>

<p>

ASUS ROG • MSI • Lenovo Legion • Acer Predator

</p>

<button>

View Collection

<FaArrowRight/>

</button>

</div>

</div>

</section>

{/* SHOP BY CATEGORY */}

<section className="brand-category-section">

<h2>

Shop By Category

</h2>

<div className="category-container">

<div className="category-item">

📱

<h4>

Mobiles

</h4>

</div>

<div className="category-item">

💻

<h4>

Laptops

</h4>

</div>

<div className="category-item">

🎧

<h4>

Audio

</h4>

</div>

<div className="category-item">

⌚

<h4>

Smart Watches

</h4>

</div>

<div className="category-item">

📷

<h4>

Cameras

</h4>

</div>

<div className="category-item">

🎮

<h4>

Gaming

</h4>

</div>

</div>

</section>

{/* WHY CHOOSE */}

<section className="why-section">

<h2>

Why Choose Premium Brands?

</h2>

<div className="why-grid">

<div className="why-card">

<FaCheckCircle/>

<h3>

100% Genuine Products

</h3>

<p>

All products are sourced directly from authorized brand partners.

</p>

</div>

<div className="why-card">

<FaCheckCircle/>

<h3>

Official Warranty

</h3>

<p>

Every purchase comes with an official manufacturer warranty.

</p>

</div>

<div className="why-card">

<FaCheckCircle/>

<h3>

Exclusive Discounts

</h3>

<p>

Enjoy premium deals, cashback offers and seasonal discounts.

</p>

</div>

<div className="why-card">

<FaCheckCircle/>

<h3>

Fast Delivery

</h3>

<p>

Quick and secure delivery with easy order tracking.

</p>

</div>

</div>

</section>

{/* NEWSLETTER */}

<section className="brand-newsletter">

<h2>

Stay Updated

</h2>

<p>

Subscribe to receive exclusive launches,
premium brand offers and early access sales.

</p>

<div className="newsletter-box">

<input

type="email"

placeholder="Enter your email address"

/>

<button>

Subscribe

</button>

</div>

</section>

{/* CTA */}

<section className="brand-cta">

<h1>

Explore 50+ Trusted Global Brands

</h1>

<p>

Shop premium quality products with exclusive
offers, secure payments and fast delivery.

</p>

<button>

Start Shopping

<FaArrowRight/>

</button>

</section>

</section>

);

}

export default Brands;