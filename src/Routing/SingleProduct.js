import React from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductsInfo from './ProductsInfo'

// const SingleProduct = ({item}) => {
const SingleProduct = () => {
    var{productId}=useParams()
    var item= ProductsInfo.find((product)=>{
        return product.id===parseInt(productId);
    })
  return (
    <div>
      <h3>ID:{item.id}</h3>
      <h3>Name:{item.Name}</h3>
      <img src={item.image} alt='not found' width={200}/>
      <h3>Price:{item.price}</h3>
      <Link to={'/products'}>Go to product</Link>
    </div>
  )
}

export default SingleProduct
