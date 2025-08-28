import React,{useState} from 'react'
import './Cart.css'
import Cartcard from '../../Components/CartCard/Cartcard'
import { useSelector } from 'react-redux'
import ec from "../../assets/images/emptycart.png"

const Cart = () => {

     let item = useSelector(state=>state)

  return (
    <div className='cart'>
        {item.cart.length<=0? <div className='empty-cart'>
            <img src={ec} alt="" />
            <h1>Empty Cart</h1>
        </div>:
        <div className='cartCard-section'>
            {item.cart.map((item)=>(
                <Cartcard name = {item.name} price = {item.price} image = {item.image} id = {item.id}/>
            ))}
        </div>
        }
    </div>
  )
}

export default Cart
