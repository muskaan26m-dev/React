import React from "react";
import "./Products.css";


const Products = () => {
  return (
    <> 
    <Navbar/>
    <div className="hero">
      

      <div className="heroTop">

        <h1>Zerodha Products</h1>

        <p>
          Sleek, modern and intuitive trading platforms.
        </p>

      </div>

      <hr />

      <div className="heroBottom">

        <div className="left">

          <img src="https://zerodha.com/static/images/products-kite.png" alt="Kite" />

        </div>

        <div className="right">

          <h2>Kite</h2>

          <p>
            Our ultra-fast flagship trading platform with streaming market
            data, advanced charts and an elegant user interface.
          </p>

          <div className="links">

            <a href="/">Learn More</a>

            <a href="/">Try Demo</a>

          </div>

          <div className="store">

            <img src="https://zerodha.com/static/images/google-play-badge.svg" alt="Google Play" />

            <img src="https://zerodha.com/static/images/appstore-badge.svg" alt="App Store" />

          </div>

        </div>

      </div>
      <div className="console">

    <div className="consoleLeft">

        <h2>Console</h2>

        <p>
            Console helps you understand your investments and trading
            performance with reports, analytics and insights.
        </p>

        <div className="consoleLink">

            <a href="/">Learn More →</a>

        </div>

    </div>

    <div className="consoleRight">

        <img src="https://zerodha.com/static/images/products-console.png" alt="Console" />

    </div>

</div>
<div className="coin">

  <div className="left">
    <img
      src="https://zerodha.com/static/images/products-coin.png"
      alt="Coin"
    />
  </div>

  <div className="right">

    <h2>Coin</h2>

    <p>
      Buy direct mutual funds online, commission-free, delivered directly to
      your Demat account. Enjoy the investment experience on your Android and
      iOS devices.
    </p>

    <div className="links">
      <a href="/">Learn More</a>
      <a href="/">Try Demo</a>
    </div>

    <div className="store">
      <img
        src="https://zerodha.com/static/images/google-play-badge.svg"
        alt="Google Play"
      />

      <img
        src="https://zerodha.com/static/images/appstore-badge.svg"
        alt="App Store"
      />
    </div>

  </div>

</div>

<div className="kiteConnect">

  <div className="kiteLeft">

    <h2>Kite Connect API</h2>

    <p>
      Build powerful trading platforms and experiences with our super simple
      HTTP/JSON APIs. If you are a startup, build your investment app and
      showcase it to our client base.
    </p>

    <div className="consoleLink">
      <a href="/">Kite Connect →</a>
    </div>

  </div>

  <div className="kiteRight">

    <img
      src="https://zerodha.com/static/images/kite-trade/landing.svg"
      alt="Kite Connect API"
    />

  </div>

</div>

<div className="Varsity">

  <div className="left">
    <img
      src="https://zerodha.com/static/images/varsity-products.svg"
      alt="Varsity"
    />
  </div>

  <div className="right">

    <h2>Varsity mobile</h2>

    <p>
      An easy-to-grasp, collection of stock market lessons with in-depth
      coverage and illustrations. Content is broken down into bite-size cards
      to help you learn on the go.
    </p>

    <div className="links">
      <a href="/">Learn More</a>
    </div>

    <div className="store">

      <img
        src="https://zerodha.com/static/images/google-play-badge.svg"
        alt="Google Play"
      />

      <img
        src="https://zerodha.com/static/images/appstore-badge.svg"
        alt="App Store"
      />

    </div>

  </div>

</div>

<div className="technology">

    <div className="topText">
        <p>
            Want to know more about our technology stack?
            <a href="/"> Check out the Zerodha.tech blog.</a>
        </p>
    </div>

    <div className="heading">
        <h1>The Zerodha Universe</h1>

        <p>
            Extend your trading and investment experience even further
            with our partner platforms
        </p>
    </div>

    <div className="cards">

        <div className="productCard">
            <img
                src="https://zerodha.com/static/images/partners/zerodhafundhouse.png"
                alt="Zerodha Fund House"
            />

            <p>
                Our asset management venture that is creating simple and
                transparent index funds to help you save for your goals.
            </p>
        </div>

        <div className="productCard">
            <img
                src="https://zerodha.com/static/images/products/sensibull-logo.svg"
                alt="Sensibull"
            />

            <p>
                Options trading platform that lets you create strategies,
                analyze positions, and examine data points like open interest,
                FII/DII, and more.
            </p>
        </div>

        <div className="productCard">
            <img
                src="https://zerodha.com/static/images/partners/tijori.svg"
                alt="Tijori"
            />

            <p>
                Investment research platform that offers detailed insights on
                stocks, sectors, supply chains, and more.
            </p>
        </div>

        <div className="productCard">
            <img
                src="https://zerodha.com/static/images/products/streak-logo.png"
                alt="Streak"
            />

            <p>
                Systematic trading platform that allows you to create and
                backtest strategies without coding.
            </p>
        </div>

        <div className="productCard">
            <img
                src="https://zerodha.com/static/images/products/smallcase-logo.png"
                alt="Smallcase"
            />

            <p>
                Thematic investing platform that helps you invest in diversified
                baskets of stocks and ETFs.
            </p>
        </div>

        <div className="productCard">
            <img
                src="https://zerodha.com/static/images/products/ditto-logo.png"
                alt="Ditto"
            />

            <p>
                Personalized advice on life and health insurance.
                No spam and no mis-selling.
            </p>
        </div>

    </div>

    <div className="signupBtn">
        <button>Sign up for free</button>
    </div>

</div>




    </div>
    </>
  );
};

export default Products;