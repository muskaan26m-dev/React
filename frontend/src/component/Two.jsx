import React from 'react'
import './two.css'
import Footer from './Footer'

const Two = () => {
  return (
    <>
    <div className='box'>
       <div className='left'>
        <h4>Unbaetable pricing</h4>
        <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
        <p className='price'>See Pricing</p>
       </div>
       <div className='right'>
         <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
         <p>Free account opening</p>
         <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
         <p> Free equity delivery and direct mutual funds</p>
         <img src="https://zerodha.com/static/images/other-trades.svg" alt="" />
         <p> Intraday and F&O</p>
       </div>
    </div>
    <Footer/>
    </>
  )
}

export default Two
