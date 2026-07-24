import React from 'react'
import './About.css'
import Footer from './Footer'
const About = () => {
  return (
    <>
    <div className='full'>
      <p className='heading'>We pioneered the discount broking model in India. Now, we are breaking ground with our technology.</p>
      <hr className='line'/>
      <div className='para'>
      <div className='LEFT'>
        <p>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology.We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>
        <p>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>
        <p>Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
      </div>
      <div className='RIGHT'>
        <p>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>
        <p>Rainmatter, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>
        <p>And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.</p>
      </div>
      </div>
      <div className='photos'>
        <h1>People</h1>
        <div className='box'>
          <div className='l'>
            <img src="https://zerodha.com/static/images/nithin-kamath.jpg" alt="" />
            <p>Nithin Kamath</p>
            <p>Founder, CEO</p>
          </div>
          <div className='r'>
            <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today,
             Zerodha has changed the landscape of the Indian broking industry.</p>
            <p>He is a member of the SEBI Secondary Market Advisory Committee </p>
            <p>(SMAC) and the Market Data Advisory Committee (MDAC).</p>
            <p>Playing basketball is his zen.</p>
            <p>Connect on Homepage / TradingQnA / Twitter </p> 
          </div>
        </div>
        <div className='box2'>
          <div className='p1'>
          <img src="https://zerodha.com/static/images/Nikhil.jpg" alt=""/>
          <p>Nikhil Kamath</p>
          <p>Co-founder & CFO</p>
          </div>
          <div className='p2'>
          <img src="https://zerodha.com/static/images/Kailash.jpg" alt="" />
          <p>Dr. Kailash Nadh</p>
          <p>CTO</p>`
          </div>
          <div className='p3'>
          <img src="https://zerodha.com/static/images/Venu.jpg" alt="" />`
          <p>Venu Madhav</p>
          <p>COO</p>
          </div>
        </div>
      <div className='box3'>
        <div className='p4'>
          <img src="https://zerodha.com/static/images/Seema.jpg" alt="" />
          <p>Seema Patil</p>
          <p>Director</p>
        </div>
        <div className='p4'>
          <img src="https://zerodha.com/static/images/karthik.jpg" alt="" />
          <p>Karthik Rangappa</p>
          <p>Chief of Education</p>
        </div>
        <div className='p4'>
          <img src="https://zerodha.com/static/images/Austin.jpg" alt="" />
          <p>Austin Prakesh</p>
          <p>Director Strategy</p>
        </div>
      </div>
      </div>
     
    </div>
    <Footer/>
    </>
  )
}

export default About
