import React from 'react'
import './Signup.css'
import Footer from './Footer'
const Signup = () => {
  return (
    <>
    <div className='whole'>
     <h1>Open a free demat and trading account online</h1>
     <h2>Start investing brokerage free and join a community of 1.6+ crore investors and traders</h2>
     <div className='box'>
      <div className='signup-left'>
        <img src="https://zerodha.com/static/images/account_open.svg" alt="" />
      </div>
      <div className='signup-right'>
        <h2>Signup now</h2>
        <p>Or track your existing application</p>
        <div className='number-box'>
          <span className='country-code'>+91</span>
          <input type="text" placeholder='Enter your mobile number' />
        </div>
        <button>Get OTP</button>
        <p>By proceeding, you agree to the Zerodha terms & privacy policy</p>
      </div>
     </div>
     <div className='2nd'>
       <div className='headinggg'>
        <h1>Investment options with Zerodha demat account</h1>
      </div>
      <div className='pictures'>
        <div className='first'>
          <img src="https://zerodha.com/static/images/stocks-acop.svg" alt="" />
          <div className='one'>
          <h3>Stocks</h3>
          <p>Invest in all exchange-listed securities</p>
          </div>
          <img src="https://zerodha.com/static/images/mf-acop.svg" alt="" />
          <div className='two'>
          <h3>Mutual funds</h3>
          <p>Invest in commission-free direct mutual funds</p>
          </div>
        </div>
        <div className='second'>
          <img src="https://zerodha.com/static/images/ipo-acop.svg" alt="" />
          <div className='three'>
            <h3>IPO</h3>
            <p>Apply to the latest IPOs instantly via UPI</p>
          </div>
          <img src="https://zerodha.com/static/images/fo-acop.svg" alt="" />
          <div className='four'>
            <h3>Future and Options</h3>
            <p>Hedge and mitigate market risk through simplified F&O trading</p>
          </div>
        </div> 
      </div>
      <button className='btn-01'>Explore Investments</button>
    
     </div>
    </div>
  <Footer/>
   </>
  )
}

export default Signup
