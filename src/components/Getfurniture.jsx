import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import image from '../logo.svg'
import Mycarousel from './Mycarousel';

const Getfurniture = () => {
   // declaring state variables
  const[products,setProducts] = useState ([])
  const[loading,setLoading] = useState ("")
  const[error,setError] = useState ("")

  // image url
  const img_url ="https://danhyrax.alwaysdata.net/static/images/"

  // navigation
  const navigate= useNavigate()

  // function to call products
  const getProduct = async() =>{
    setLoading("Please wait as we retrieve products")
    try {
      const response = await axios.get("https://danhyrax.alwaysdata.net/api/get_product_details")
      setProducts(response.data)
      setLoading("")
    } catch (error) {
      setError(error.message)
    }
  }

  // useEffect to retrieve products automatically
  useEffect(()=>{
   getProduct()
  },[]);
  return (
    <div className='row' id='name'>
       <br/><br/><h3>Available Products</h3><br/>

       <Mycarousel/>
        {/* binding variables */}
        {loading}
        {error}


      {/* designing the products card */}

      {products.map((product) =>(

      <div className='col-md-3 justify-content-center mb-4'
      key={product.product_id}>
        <div className='card shadow card-margin'>
          <img src={img_url + product.product_photo} alt={product.product_photo} className='mt-2 product_img'/>

          {/* the products details */}
          <div className='card-body'>
            <h5 className='mt-2'>{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <b className='text-warning'>Ksh. {product.product_cost}</b><br/><br/>

            <button className='btn btn-dark mt-2 w-100' onClick={()=>navigate("/makePayment",{state:{product}})}>Purchase Now</button>
          </div>
        </div>
      </div>
      ))}
    </div>
  )
}

export default Getfurniture