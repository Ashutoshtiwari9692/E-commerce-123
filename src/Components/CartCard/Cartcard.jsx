import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import "./CartCard.css"
import image1 from "../../assets/images/image1.jpg"
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../../redux/cartSlice';

const Cartcard = ({name,price,image,id}) => {
  let dispatch = useDispatch()
  return (
    <div className='CartCard'>
      <div className="left-card">
        <img src={image} alt="" />
        <div className="name-price"></div>
        <span>{name}</span>
        <span>{price}/-</span>
      </div>
      <div className="right-card">
        <button onClick={()=>
          dispatch(RemoveItem(id))
        }>Remove <RiDeleteBin6Line /></button>
      </div>
      
    </div>
  )
}

export default Cartcard

