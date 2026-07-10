import { useState } from "react";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaHeart,
  FaShoppingCart,
  FaBolt,
  FaShieldAlt,
  FaTruck,
  FaUndo,
  FaCheckCircle,
  FaTag,
  FaGift,
  FaMedal
} from "react-icons/fa";

import "../css/productDetails.css";

function ProductDetails() {

  const product = {

    id:1,

    brand:"Apple",

    name:"Apple iPhone 16 Pro Max",

    category:"Smartphones",

    price:149999,

    oldPrice:164999,

    discount:"9% OFF",

    rating:4.9,

    reviews:"18,452",

    sold:"50K+",

    stock:"In Stock",

    warranty:"1 Year Apple Warranty",

    delivery:"Free Delivery by Tomorrow",

    image:[
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=900",
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=900"
    ],

    colors:[
      "Natural Titanium",
      "Black Titanium",
      "White Titanium",
      "Desert Titanium"
    ],

    storage:[
      "256 GB",
      "512 GB",
      "1 TB"
    ]

  };

  const [mainImage,setMainImage]=useState(product.image[0]);

  const [color,setColor]=useState(product.colors[0]);

  const [storage,setStorage]=useState(product.storage[0]);

  const [quantity,setQuantity]=useState(1);

  const renderStars=(rating)=>{

      const stars=[];

      for(let i=1;i<=5;i++){

          if(rating>=i){

              stars.push(<FaStar key={i}/>);

          }

          else if(rating>=i-.5){

              stars.push(<FaStarHalfAlt key={i}/>);

          }

          else{

              stars.push(<FaRegStar key={i}/>);

          }

      }

      return stars;

  };

  return(

<section className="product-details">

<div className="product-container">

<div className="gallery-section">

<div className="thumbnail-column">

{
product.image.map((img,index)=>(

<img
key={index}
src={img}
alt=""
className={mainImage===img?"active-thumb":""}
onClick={()=>setMainImage(img)}
/>

))
}

</div>

<div className="main-image">

<img
src={mainImage}
alt={product.name}
/>

<div className="discount-badge">

{product.discount}

</div>

</div>

</div>

<div className="product-info">

<div className="brand-badge">

<FaMedal/>

Official Apple Store

</div>

<h1>

{product.name}

</h1>

<p className="category">

Category :
<strong> {product.category}</strong>

</p>

<div className="rating-row">

<div className="stars">

{renderStars(product.rating)}

</div>

<span>

{product.rating}

</span>

<span>

({product.reviews} Ratings)

</span>

<span>

• {product.sold} Sold

</span>

</div>

<div className="price-row">

<h2>

₹{product.price.toLocaleString()}

</h2>

<del>

₹{product.oldPrice.toLocaleString()}

</del>

<span className="save-tag">

Save ₹15,000

</span>

</div>

<div className="offer-box">

<FaGift/>

Extra ₹5,000 Instant Discount on HDFC Credit Card

</div>

<div className="offer-box">

<FaTag/>

No Cost EMI starting ₹6,249/month

</div>

<h3>

Choose Color

</h3>

<div className="color-options">

{
product.colors.map((item,index)=>(

<button
key={index}
className={
color===item?"active-option":""
}
onClick={()=>setColor(item)}
>

{item}

</button>

))
}

</div>

<h3>

Choose Storage

</h3>

<div className="storage-options">

{
product.storage.map((item,index)=>(

<button
key={index}
className={
storage===item?"active-option":""
}
onClick={()=>setStorage(item)}
>

{item}

</button>

))
}

</div>

<h3>

Quantity

</h3>

<div className="quantity-box">

<button
onClick={()=>
quantity>1 &&
setQuantity(quantity-1)
}
>

-

</button>

<span>

{quantity}

</span>

<button
onClick={()=>
setQuantity(quantity+1)
}
>

+

</button>

</div>
{/* BUY BOX */}

<div className="buy-box">

    <div className="stock-status">

        <FaCheckCircle/>

        <span>{product.stock}</span>

    </div>

    <div className="delivery-info">

        <FaTruck/>

        <div>

            <h4>Delivery</h4>

            <p>{product.delivery}</p>

        </div>

    </div>

    <div className="delivery-info">

        <FaUndo/>

        <div>

            <h4>Easy Returns</h4>

            <p>7 Days Replacement Available</p>

        </div>

    </div>

    <div className="delivery-info">

        <FaShieldAlt/>

        <div>

            <h4>Warranty</h4>

            <p>{product.warranty}</p>

        </div>

    </div>

    <div className="button-group">

        <button className="cart-btn">

            <FaShoppingCart/>

            Add to Cart

        </button>

        <button className="buy-btn">

            <FaBolt/>

            Buy Now

        </button>

        <button className="wishlist-btn">

            <FaHeart/>

        </button>

    </div>

</div>

{/* PRODUCT HIGHLIGHTS */}

<div className="highlights">

    <h2>Highlights</h2>

    <ul>

        <li>A18 Pro Chip with AI Engine</li>

        <li>6.9-inch Super Retina XDR OLED Display</li>

        <li>48MP Triple Professional Camera System</li>

        <li>5x Optical Zoom Telephoto Lens</li>

        <li>Apple Intelligence Ready</li>

        <li>Natural Titanium Premium Finish</li>

        <li>USB Type-C Fast Charging</li>

        <li>Up to 33 Hours Video Playback</li>

    </ul>

</div>

{/* AVAILABLE OFFERS */}

<div className="offers-section">

    <h2>Available Offers</h2>

    <div className="offer-card">

        <FaGift/>

        <div>

            <h4>Bank Offer</h4>

            <p>

                Flat ₹5,000 Instant Discount on HDFC Credit Cards.

            </p>

        </div>

    </div>

    <div className="offer-card">

        <FaGift/>

        <div>

            <h4>No Cost EMI</h4>

            <p>

                EMI starts from ₹6,249/month for 24 months.

            </p>

        </div>

    </div>

    <div className="offer-card">

        <FaGift/>

        <div>

            <h4>Exchange Bonus</h4>

            <p>

                Exchange your old smartphone and save up to ₹65,000.

            </p>

        </div>

    </div>

    <div className="offer-card">

        <FaGift/>

        <div>

            <h4>Student Offer</h4>

            <p>

                Students get additional Apple Education benefits.

            </p>

        </div>

    </div>

</div>

</div>

</div>

{/* SPECIFICATIONS */}

<section className="specifications">

    <h2>Technical Specifications</h2>

    <table>

        <tbody>

            <tr>

                <td>Brand</td>

                <td>Apple</td>

            </tr>

            <tr>

                <td>Model</td>

                <td>iPhone 16 Pro Max</td>

            </tr>

            <tr>

                <td>Display</td>

                <td>6.9-inch Super Retina XDR OLED</td>

            </tr>

            <tr>

                <td>Processor</td>

                <td>A18 Pro Chip</td>

            </tr>

            <tr>

                <td>RAM</td>

                <td>12 GB</td>

            </tr>

            <tr>

                <td>Storage</td>

                <td>{storage}</td>

            </tr>

            <tr>

                <td>Rear Camera</td>

                <td>48MP + 48MP + 12MP</td>

            </tr>

            <tr>

                <td>Front Camera</td>

                <td>12MP TrueDepth</td>

            </tr>

            <tr>

                <td>Battery</td>

                <td>Up to 33 Hours Video Playback</td>

            </tr>

            <tr>

                <td>Operating System</td>

                <td>iOS 26</td>

            </tr>

            <tr>

                <td>Warranty</td>

                <td>1 Year Manufacturer Warranty</td>

            </tr>

        </tbody>

    </table>

</section>
{/* DESCRIPTION */}

<section className="description-section">

    <h2>About this Product</h2>

    <p>

        Experience the next generation of innovation with the Apple
        iPhone 16 Pro Max. Designed using premium Titanium and powered
        by the latest A18 Pro chip, this flagship smartphone delivers
        unmatched performance, industry-leading camera technology and
        exceptional battery life.

    </p>

    <p>

        Whether you're a professional creator, gamer or everyday user,
        the iPhone 16 Pro Max provides lightning-fast performance,
        advanced AI capabilities and Apple's most intelligent camera
        system ever built.

    </p>

</section>

{/* WHY BUY */}

<section className="why-buy">

    <h2>Why You'll Love It</h2>

    <div className="feature-grid">

        <div className="feature-card">

            <h3>🚀 Fastest Performance</h3>

            <p>
                Powered by the A18 Pro chipset delivering desktop-class speed.
            </p>

        </div>

        <div className="feature-card">

            <h3>📷 Pro Camera</h3>

            <p>
                Capture DSLR-quality photos and cinematic videos effortlessly.
            </p>

        </div>

        <div className="feature-card">

            <h3>🔋 All Day Battery</h3>

            <p>
                Enjoy uninterrupted productivity and entertainment.
            </p>

        </div>

        <div className="feature-card">

            <h3>🛡 Premium Titanium</h3>

            <p>
                Stronger, lighter and more durable than previous generations.
            </p>

        </div>

    </div>

</section>

{/* CUSTOMER REVIEWS */}

<section className="reviews">

<h2>

Customer Reviews

</h2>

<div className="review-card">

<h3>

★★★★★ Rahul Sharma

</h3>

<p>

Absolutely amazing phone. Camera quality is unbelievable
and battery easily lasts the whole day.

</p>

</div>

<div className="review-card">

<h3>

★★★★★ Sneha Patel

</h3>

<p>

Worth every rupee. Display and performance are next level.

</p>

</div>

<div className="review-card">

<h3>

★★★★☆ Aman Verma

</h3>

<p>

Premium feel and excellent software experience.

</p>

</div>

</section>

{/* FREQUENTLY BOUGHT */}

<section className="bundle-section">

<h2>

Frequently Bought Together

</h2>

<div className="bundle-grid">

<div className="bundle-card">

<img
src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400"
alt=""
/>

<h4>

Apple MagSafe Charger

</h4>

<p>

₹4,999

</p>

</div>

<div className="bundle-card">

<img
src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400"
alt=""
/>

<h4>

AirPods Pro

</h4>

<p>

₹24,999

</p>

</div>

<div className="bundle-card">

<img
src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400"
alt=""
/>

<h4>

Apple Watch Ultra

</h4>

<p>

₹89,999

</p>

</div>

</div>

</section>

{/* TOP BRANDS */}

<section className="brands-section">

<h2>

Top Brands Available

</h2>

<div className="brands-grid">

<span>Apple</span>
<span>Samsung</span>
<span>Sony</span>
<span>Dell</span>
<span>HP</span>
<span>ASUS</span>
<span>Lenovo</span>
<span>Acer</span>
<span>MSI</span>
<span>LG</span>
<span>OnePlus</span>
<span>Google</span>
<span>Xiaomi</span>
<span>Canon</span>
<span>Nikon</span>
<span>Bose</span>
<span>JBL</span>
<span>Nike</span>
<span>Adidas</span>
<span>Puma</span>
<span>Titan</span>
<span>Fossil</span>
<span>Logitech</span>
<span>Razer</span>
<span>PlayStation</span>
<span>Xbox</span>

</div>

</section>

{/* RELATED PRODUCTS */}

<section className="related-products">

<h2>

Similar Premium Products

</h2>

<div className="related-grid">

<div className="related-item">

<img
src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600"
alt=""
/>

<h4>

Samsung Galaxy S25 Ultra

</h4>

<p>

₹1,29,999

</p>

</div>

<div className="related-item">

<img
src="https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=600"
alt=""
/>

<h4>

MacBook Air M4

</h4>

<p>

₹1,24,999

</p>

</div>

<div className="related-item">

<img
src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
alt=""
/>

<h4>

Sony WH-1000XM5

</h4>

<p>

₹29,999

</p>

</div>

<div className="related-item">

<img
src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600"
alt=""
/>

<h4>

Apple Watch Ultra 2

</h4>

<p>

₹89,999

</p>

</div>

</div>

</section>

</section>

);

}

export default ProductDetails;