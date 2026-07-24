import React from 'react'
import "./Footer.css";
import XIcon from '@mui/icons-material/X';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TelegramIcon from '@mui/icons-material/Telegram';
const Footer = () => {
  return (
   <div className='footer'>
    <div className='footer-left'>
        <img src="https://zerodha.com/static/images/logo.svg" alt="Zerodha" />
        <p>&copy; 2010 - 2026, Zerodha Broking Ltd.  </p>
<p>All rights reserved.</p>
<div className='social-icons'>
<XIcon/> 
< FacebookIcon />
< InstagramIcon />
<LinkedInIcon/>
</div>
<hr />
<div className='social-icons'>
<YouTubeIcon/>
<WhatsAppIcon/>
<TelegramIcon/>
</div>
<div className='app'>
  <img src="https://zerodha.com/static/images/google-play-badge-light.svg" alt="" />
  <img src="https://zerodha.com/static/images/appstore-badge-light.svg" alt="" />
</div>
         </div>
         <div className='footer-right'>
          <div className='footer-col'>
            <h4>Account</h4>
            <a href="#">Open demat account</a>
            <a href="#">Minor demat account</a>
            <a href="#">NRI demat account</a>
            <a href="#">HUF demat account</a>
            <a href="#">Commodity</a>
            <a href="#">Dematerialisation</a>
            <a href="#">Fund transfer</a>
            <a href="#">MTF</a>
          </div>
          <div className='footer-col'>
            <h4>Support</h4>
            <a href="#">Contact us </a>
            <a href="#">Support portal</a>
            <a href="#">How to file a complaint?</a>
            <a href="#">Status of your complaints</a>
            <a href="#">Bulletin</a>
            <a href="#">Circular</a>
            <a href="#">Z-Connect blog</a>
            <a href="#">Downloads</a>
          </div>
          <div className='footer-col'>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Philosophy</a>
            <a href="#">Press & media</a>
            <a href="#">Careers</a>
            <a href="#">Zerodha Cares (CSR)</a>
            <a href="#">Zerodha.tech</a>
            <a href="#">Open source</a>
            <a href="#">Raferral program</a>
          </div>
          <div className='footer-col'>
            <h4>Quick links</h4>
            <a href="#">Upcoming IPOs</a>
            <a href="#"> Brokerage charges</a>
            <a href="#"> Market holidays</a>
            <a href="#">Economic calender</a>
            <a href="#">Calculators</a>
            <a href="#">Markets</a>
            <a href="#">Sectors</a>
            <a href="#">Gift Nifty</a>
          </div>
         </div>
   </div>
  )
}

export default Footer