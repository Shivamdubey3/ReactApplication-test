import React, { useState } from 'react'
import ProductsInfo from './ProductsInfo'
// import SingleProduct from './SingleProduct';
import { Link } from 'react-router-dom';

const Product = () => {
    var [items,setItems]=useState(ProductsInfo);
  return (
    <div>
      {items.map((item)=>{
        return(
            // <SingleProduct item={item}/>
            <div>
                <h3>{item.name}</h3>
                <Link to={`/product/${item.id}`}>Click Here for more Info......</Link>
            </div>
        )
      })}
    </div>
  )
}

export default Product
