import { useEffect, useState } from "react";
import {
    FaBolt,
    FaFire,
    FaClock,
    FaShoppingCart,
    FaHeart,
    FaStar,
    FaArrowRight
} from "react-icons/fa";

import "../css/flashSale.css";

function FlashSale() {

const [time,setTime]=useState({

days:2,

hours:14,

minutes:32,

seconds:18

});

useEffect(()=>{

const timer=setInterval(()=>{

setTime((prev)=>{

let {days,hours,minutes,seconds}=prev;

if(seconds>0){

seconds--;

}

else{

seconds=59;

if(minutes>0){

minutes--;

}

else{

minutes=59;

if(hours>0){

hours--;

}

else{

hours=23;

if(days>0){

days--;

}

}

}

}

return{

days,

hours,

minutes,

seconds

};

});

},1000);

return()=>clearInterval(timer);

},[]);

const categories=[

"Mobiles",

"Laptops",

"Gaming",

"Fashion",

"Electronics",

"Smart Watches",

"Headphones",

"Television"

];

const flashProducts=[

{

id:1,

name:"Apple iPhone 16 Pro Max",

brand:"Apple",

price:"₹1,49,999",

oldPrice:"₹1,64,999",

discount:"9% OFF",

rating:"4.9",

stock:"Only 8 Left",

image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900"

},

{

id:2,

name:"Samsung Galaxy S25 Ultra",

brand:"Samsung",

price:"₹1,29,999",

oldPrice:"₹1,44,999",

discount:"10% OFF",

rating:"4.8",

stock:"Only 12 Left",

image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900"

},

{

id:3,

name:"MacBook Air M4",

brand:"Apple",

price:"₹1,14,999",

oldPrice:"₹1,29,999",

discount:"11% OFF",

rating:"4.9",

stock:"Only 5 Left",

image:"https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=900"

},

{

id:4,

name:"Sony WH-1000XM5",

brand:"Sony",

price:"₹29,999",

oldPrice:"₹34,999",

discount:"15% OFF",

rating:"4.8",

stock:"Only 18 Left",

image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900"

}

];

return(

<section className="flash-sale">

{/* HERO */}

<section className="sale-hero">

<div className="sale-left">

<span className="sale-tag">

<FaFire/>

Mega Flash Sale

</span>

<h1>

Biggest Deals Of The Year

</h1>

<p>

Grab premium products from Apple, Samsung,
Sony, Dell, HP, ASUS and many more with
exclusive discounts available for a limited time.

</p>

<button>

Shop Now

<FaArrowRight/>

</button>

</div>

<div className="sale-right">

<div className="countdown-card">

<h2>

<FaClock/>

 Sale Ends In

</h2>

<div className="timer">

<div>

<h1>{time.days}</h1>

<p>Days</p>

</div>

<div>

<h1>{time.hours}</h1>

<p>Hours</p>

</div>

<div>

<h1>{time.minutes}</h1>

<p>Minutes</p>

</div>

<div>

<h1>{time.seconds}</h1>

<p>Seconds</p>

</div>

</div>

</div>

</div>

</section>

{/* CATEGORY */}

<section className="sale-categories">

<h2>

Browse Categories

</h2>

<div className="category-grid">

{

categories.map((item,index)=>(

<button key={index}>

{item}

</button>

))

}

</div>

</section>

{/* FLASH PRODUCTS */}

<section className="flash-products">

<h2>

<FaBolt/>

 Lightning Deals

</h2>

<div className="product-grid">

{

flashProducts.map((product)=>(

<div
className="flash-card"
key={product.id}
>

<div className="discount">

{product.discount}

</div>

<img
src={product.image}
alt={product.name}
/>

<h5>

{product.brand}

</h5>

<h3>

{product.name}

</h3>

<div className="rating">

<FaStar/>

{product.rating}

</div>

<div className="price">

<h2>

{product.price}

</h2>

<del>

{product.oldPrice}

</del>

</div>

<p className="stock">

{product.stock}

</p>
<div className="progress-container">

<div
className="progress-bar"
style={{

width:
product.id===1?"90%":
product.id===2?"80%":
product.id===3?"95%":"75%"

}}
>

</div>

</div>

<div className="card-buttons">

<button className="cart-btn">

<FaShoppingCart/>

Add to Cart

</button>

<button className="wishlist-btn">

<FaHeart/>

</button>

</div>

<button className="buy-btn">

Buy Now

</button>

</div>

))

}

</div>

</section>

{/* TODAY'S SPECIAL DEAL */}

<section className="special-deal">

<div className="deal-content">

<h5>

🔥 TODAY'S SPECIAL OFFER

</h5>

<h1>

Save Up To 70% On Top Brands

</h1>

<p>

Limited-time discounts on Smartphones,
Laptops, Gaming Accessories, Fashion,
Smart TVs, Home Appliances and more.

</p>

<button>

Explore Deals

<FaArrowRight/>

</button>

</div>

</section>

{/* TOP BRANDS */}

<section className="top-brands">

<h2>

Featured Brands

</h2>

<div className="brands-grid">

<div>Apple</div>

<div>Samsung</div>

<div>Sony</div>

<div>Dell</div>

<div>HP</div>

<div>ASUS</div>

<div>Lenovo</div>

<div>MSI</div>

<div>LG</div>

<div>OnePlus</div>

<div>Canon</div>

<div>Nike</div>

</div>

</section>

{/* WHY SHOP */}

<section className="benefits">

<h2>

Why Shop With Us?

</h2>

<div className="benefit-grid">

<div className="benefit-card">

🚚

<h3>

Free Delivery

</h3>

<p>

Free shipping on all flash sale orders.

</p>

</div>

<div className="benefit-card">

⚡

<h3>

Fast Delivery

</h3>

<p>

Same Day & Next Day Delivery Available.

</p>

</div>

<div className="benefit-card">

🔒

<h3>

Secure Payment

</h3>

<p>

100% Safe Online Transactions.

</p>

</div>

<div className="benefit-card">

↩

<h3>

Easy Returns

</h3>

<p>

7 Days Easy Return & Replacement.

</p>

</div>

</div>

</section>

{/* NEWSLETTER */}

<section className="newsletter">

<h1>

Never Miss Another Flash Sale

</h1>

<p>

Subscribe and receive exclusive deals,
early access and member-only discounts.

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

</section>

);

}

export default FlashSale;