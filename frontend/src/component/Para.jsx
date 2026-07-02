import React from 'react'
import './para.css';
const Para = () => {
  return (
    <div className='main'>
       
     <div className='written'>
        <h2 className='Large'>Trust with confidence</h2>
        <h3 className='medium'>Customer first always</h3>
        <p className='small'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
        <h3 className='medium'>No spam or gimmicks</h3>
        <p className='small'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
        <h3 className='medium'>The Zerodha universe</h3>
        <p className='small'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
        <h3 className='medium' >Do better with money</h3>
        <p className='small'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
     </div>
     <div className='image'>
        <img src="https://zerodha.com/static/images/ecosystem.png" alt="" />
     </div>
    </div>
  )
}

export default Para
