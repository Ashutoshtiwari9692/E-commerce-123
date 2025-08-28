import React from 'react'
import Nav from './Components/Nav]/Nav';
import Home from './pages/Home/Home'
import Footer from './Components/Footer/Footer';
import {  BrowserRouter, Routes, Route} from "react-router-dom";
import Shop from './pages/Shop/Shop';
import Cart from './pages/cart/Cart';

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Shop' element={<Shop/>}/>
        <Route path='/Cart' element={<Cart/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App

