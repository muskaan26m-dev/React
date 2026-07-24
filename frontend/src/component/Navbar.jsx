import React from 'react'
import "./navbar.css"
import MenuIcon from '@mui/icons-material/Menu';
import {Link} from "react-router-dom"
import Signup from './Signup';
import About from './About';
import Product from './Product';
import Pricing from './Pricing';
import Support from './Support';


const Navbar = () => {
  return (
    <div className='navbar'>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWhdd-Kc_nPS3OxcQcy9HfPJYcB82wcb9hUVMdoN-d5Q&s=10" alt="" />

    <div className='info'>
        <p><Link to="/Signup">Signup</Link></p>
        <p> <Link to="/About">About</Link></p>
        <p><Link to = "/Product">Products</Link></p>
        <p><Link to = "/Pricing">Pricing</Link></p>
        <p><Link to = "/Support">Support</Link></p>
        <MenuIcon className='icon' />
    </div>          
    </div>

  )
}

export default Navbar
