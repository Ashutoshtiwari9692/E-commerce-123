import React from 'react'
import image1 from "../../assets/images/image1.jpg";
import './product.css'
import { useDispatch } from 'react-redux';
import { Additem } from '../../redux/cartSlice';
const product = ({name,image,price,id}) => {

  let dispatch = useDispatch();

  return (
    <div className='product'>
      <img src={image} alt="" />
      <div className="product-details">
        <span className='name'>{name}</span>
        <span className='price'>Rs {price}/-</span>
        <button onClick={()=>{

     dispatch(Additem({name:name,image:image,price:price,id:id}))  
      }}>Add +</button>
      </div>
    </div>
  )
}

export default product
