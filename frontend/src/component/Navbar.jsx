import React from 'react'
import "./navbar.css";
import About from './About';
import MenuIcon from '@mui/icons-material/Menu';
import {Link} from "react-router-dom"
import Products from './Products';
import Signup from './Signup';
import Pricing from './Pricing';
const Navbar = () => {
  return (
    <div className='navbar'>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWhdd-Kc_nPS3OxcQcy9HfPJYcB82wcb9hUVMdoN-d5Q&s=10" alt="" />

    <div className='info'>
        <p><Link to="/Signup">Signup</Link></p>
        <p> <Link to="/About">About</Link></p>
        <p> <Link to="/Products">Product</Link></p>
        <p> <Link to="/Pricing">Pricing</Link></p>
        <p>Support</p>
        <MenuIcon className='icon' />
    </div>          
    </div>

  )
}

export default Navbar
