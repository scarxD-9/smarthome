import axios from 'axios';
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
import image from '../logo.svg'

const Mpesapayment = () => {
  // declaring state variables
  const {product} = useLocation().state ||{};
  const [phone,setPhone]= useState("")
  const [message,setMessage]= useState("")
  const[error,setError] = useState("")

  // image url
  const img_url = "https://danhyrax.alwaysdata.net/static/images/"

  const handleSubmit = async(e) =>{
    e.preventDefault()

    setMessage("Please wait as we process the transaction.")

    try {
      // retrieving user and product details
      const formData = new FormData()
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)

      // adding base url
      const response = await axios.post("https://danhyrax.alwaysdata.net/api/mpesa_payment",formData)
      console.log(response.data)
    } catch (error) {
      setError(error.message)
    }
  }
  return (
      <div className='row justify-content-center mb-4'>
      <h1 className=''>LIPA NA MPESA</h1>
      <div className='col-md-6 card shadow card-margin' id='mpesa'>
      <img src={img_url + product.product_photo} alt="product.product_photo"/>
      <p>Product Name:{product.product_name}</p>
      <p className='text-warning'>Product Cost:Ksh. {product.product_cost}</p>
      {/* binding variables */}
        {phone}
        {message}
        {error}
      {/* phone input */}
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="">Phone Number</label>

        <input
        type='tel'
        placeholder='Enter Phone Number'
        className='form-control' 
        onChange={(e)=>setPhone(e.target.value)}/><br/>


        <button className='btn btn-dark'> 
         Make Payment
        </button>
      </form>
      </div>
    </div>
  )
}

export default Mpesapayment