import "../css/deals.css";

function Deals() {
  return (
    <section className="deals">

      <div className="deals__left">
        <h2>🔥 Mega Deals of the Day</h2>
        <p>
          Grab exclusive discounts on top electronics, fashion & lifestyle products.
          Limited time offers only.
        </p>

        <button>Shop Deals</button>
      </div>

      <div className="deals__right">
        <div className="deal-card">
          <h3>Up to 70% OFF</h3>
          <p>On Electronics</p>
        </div>

        <div className="deal-card">
          <h3>Flat 50% OFF</h3>
          <p>Fashion Collection</p>
        </div>

        <div className="deal-card">
          <h3>Buy 1 Get 1</h3>
          <p>Home Essentials</p>
        </div>
      </div>

    </section>
  );
}

export default Deals;