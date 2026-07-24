import React from 'react'
import "./Support.css";
import Footer from './Footer';


        import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
        import ControlPointIcon from '@mui/icons-material/ControlPoint';
        import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
        import StarBorderPurple500Icon from '@mui/icons-material/StarBorderPurple500';
        import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
        import FilterTiltShiftIcon from '@mui/icons-material/FilterTiltShift';
        import TollIcon from '@mui/icons-material/Toll';
const support = () => {
  return (
    <>
    <div className='support'>
      <div className='bar'>
      <div className='portal'>
        <h2>Support Portal</h2>
        <button className='btn'>
          My Tickets
        </button>
          </div>
        <div className='search-bar'>
        <input type="text" placeholder='Eg: How do I open my account, How do i activate F&O...' />
        </div>
      </div>
      <div className='section'>
      <div className='container-1'>
      <div className='support-items'>
        <div className='left'>
          <ControlPointIcon className='clr'/>
          <span>Account Opening</span>
        </div>
        <KeyboardArrowDownIcon/>
      </div>
       <div className='support-items'>
        <div className='left'>
         < AccountCircleOutlinedIcon/>
          <span>Your Zerodha Account</span>
        </div>
        <KeyboardArrowDownIcon/>
      </div>
       <div className='support-items'>
        <div className='left'>
          < StarBorderPurple500Icon/>
          <span>Kite</span>
        </div>
        <KeyboardArrowDownIcon/>
      </div>
       <div className='support-items'>
        <div className='left'>
          <CurrencyRupeeIcon/>
          <span>Funds</span>
        </div>
        <KeyboardArrowDownIcon/>
      </div>
       <div className='support-items'>
        <div className='left'>
          <FilterTiltShiftIcon/>
          <span>Console</span>
        </div>
        <KeyboardArrowDownIcon/>
      </div>
       <div className='support-items'>
        <div className='left'>
          <TollIcon/>
          <span>Coin</span>
        </div>
        <KeyboardArrowDownIcon/>
      </div>
      </div>
      <div className='right-section'>
        <div className='notice-box'>
          <ul>
            <li>
              <a href="/"> Surveillance measure on scrips - July 2026</a>
            </li>
            <li>
              <a href="/">Current Buybacks - July 2026</a>
            </li>
          </ul>
        </div>
       <div className='quick-links'>
        <p>Quick links</p>
        <a href="#">1. Track account opening</a>
        <a href="#"> 2. Track segment activation</a>
        <a href="#"> 3. Intraday margins</a>
        <a href="#"> 4. Kite user manual</a>
        <a href="#"> 5. Learn how to create a ticket</a>
       </div>
      </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default support
