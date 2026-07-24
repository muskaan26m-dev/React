import React from 'react'
import './Pricing.css'
import Footer from './Footer'
const Pricing = () => {
  return (
    <>
    <div className='pricing'>
      <div className='two-lines'>
        <h2>Charges</h2>
        <p>List of all charges and taxes</p>
      </div>
      <div className='charges'>
        <div className='i-1'>
          <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
          <h2>Free equity delivery</h2>
          <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>
        <div className='i-2'>
          <img src="https://zerodha.com/static/images/other-trades.svg" alt="" />
          <h2>Intraday and F&O trades</h2>
          <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>
        <div className='i-3'>
          <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
          <h2>Free direct MF </h2>
          <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>

    </div>
    <Footer/>
    </>
  )
}

export default Pricing
