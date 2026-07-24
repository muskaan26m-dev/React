import React from 'react'
import Footer from "./Footer";
import './Product.css'
const Products = () => {
  return (
    <>
    <div className='zerodha-products'>
      <div className='headings'>
      <h2>Zerodha Products</h2>
      <p>Sleek, modern, and intuitive trading platforms</p>
      <p>Check out our investment offerings →</p>
      </div>
      <div className='kite'>
        <div className='kite-image'>
          <img src="https://zerodha.com/static/images/products-kite.png" alt="" />
        </div>
        <div className='about-kite'>
          <h2>Kite</h2>
          <p>Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.</p>
          <img src="https://zerodha.com/static/images/google-play-badge.svg" alt="" />
          <img src="https://zerodha.com/static/images/appstore-badge.svg" alt="" />
        </div>
      </div>
      <div className='console'>
        <div className='about-console'>
          <h2>Console</h2>
          <p>The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.
Learn more </p>
        </div>
        <div className='console-image'>
          <img src="https://zerodha.com/static/images/products-console.png" alt="" />
        </div>
      </div>
      <div className='coin'>
        <div className='coin-image'>
          <img src="https://zerodha.com/static/images/products-coin.png" alt="" />
        </div>
        <div className='about-coin'>
          <h2>Coin</h2>
          <p>Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices.Coin </p>
        </div>
      </div>
      <div className='API'>
        <div className='about-API'>
          <h2>Kite Connect API</h2>
          <p>Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.</p>
        </div>
        <div className='API-image'>
          <img src="https://zerodha.com/static/images/kite-trade/landing.svg" alt="" />
        </div>
      </div>
      <div className='varsity'>
        <div varsity-image>
          <img src="https://zerodha.com/static/images/varsity-products.svg" alt="" />
        </div>
        <div className='about-varsity'>
          <h2>Varsity mobile</h2>
          <p>An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.</p>
        </div>
      </div>
     <div className='tech'>
      <p>Want to know more about our technology stack? Check out the Zerodha.tech blog.</p>
     </div>
     <div className='universe'>
      <h1>The Zerodha Universe</h1>
      <p>Extend your trading and investment experience even further with our partner platforms</p>
      <div className='platforms'>
        <div className='platform-1'>
          <div className='image-1'>
          <img src="https://zerodha.com/static/images/partners/zerodhafundhouse.png" alt="" />
          <p>Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
          </div>
          <div className='image-2'>
            <img src="https://zerodha.com/static/images/products/sensibull-logo.svg" alt="" />
            <p>Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
          </div>
          <div className='image-3'>
            <img src="https://zerodha.com/static/images/partners/tijori.svg" alt="" />
            <p>Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.</p>
          </div>
        </div>
        <div className='platform-2'>
          <div className='image-4'>
            <img src="https://zerodha.com/static/images/products/streak-logo.png" alt="" />
            <p>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
          </div>
          <div className='image-5'>
            <img src="https://zerodha.com/static/images/products/smallcase-logo.png" alt="" />
            <p>Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
          </div>
          <div className='image-6'>
            <img src="https://zerodha.com/static/images/products/ditto-logo.png" alt="" />
            <p>Personalized advice on life and health insurance. No spam and no mis-selling.</p>
          </div>
        </div>
      </div>
    <button>Sign up for free</button>
     </div>
    </div>
    <Footer/>
    </>
  )
}

export default Products