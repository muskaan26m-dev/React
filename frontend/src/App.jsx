import React from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Final from './component/Final'
import Signup from './component/Signup'
import About from './component/About'
import Products from './component/Products'
import Pricing from './component/Pricing'

const App = () => {
  return (
  <Router>
    <Routes>
      <Route path = '/' element = {<Final/>}/>
      <Route path = '/about' element = {<About/>}/>
      <Route path = '/Signup' element = {<Signup/>}/>
      <Route path = '/Products' element = {<Products/>}/>
      <Route path = '/Pricing' element = {<Pricing/>}/>
      
    </Routes>
  </Router> 
  
  )
}

export default App

