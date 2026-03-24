import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addfurniture = () => {
  const[product_name,setProductName] = useState("")
const[product_description,setProductDescription] = useState("") 
const[product_cost,setProductCost] = useState("") 
const[product_photo,setProductPhoto] = useState("") 

 // status messages
const[loading,setLoading]= useState("")
const[error,setError] = useState("")
const[success,setSuccess]= useState("")
  

// function to add products to database
const handleSubmit = async(e) =>{
  e.preventDefault()
  setLoading("Please wait...")
  try {
    //retrieve product details
    const formData = new FormData();
    formData.append("product_name",product_name)
    formData.append("product_description",product_description)
    formData.append("product_cost",product_cost)
    formData.append("product_photo",product_photo)

    // adding base url
    const response = await axios.post("https://danhyrax.alwaysdata.net/api/add_product",formData);
    setSuccess(response.data.success)
    setLoading("")

  } catch (error) {
    setError(error.message)
  }
}

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 card shadow m-2 p-4" id='name'>
        <h1>ADD NEW FURNITURE</h1>
        {/* Binding variables */}



  <nav>
  <Link to='/' className="btn btn-dark">Get All Furnitures</Link><br/><br/>
  </nav>
  <form action="" onSubmit={handleSubmit}>
<label htmlFor="">Name</label>
    <input 
        type="text" 
        placeholder='Enter product name'  
        className='form-control'
        onChange={(e) =>setProductName(e.target.value)} 
        required/>    
         <br/><br/>
<label htmlFor="">Description</label>
        <textarea 
        placeholder='Enter product description'
        name="" 
        id=""
        className='form-control'
        onChange={(e) =>setProductDescription(e.target.value)}
        required  > 
        </textarea><br/><br/>

<label htmlFor="">Cost</label>
        <input 
        type="number" 
        placeholder='Enter product cost' 
        
        className='form-control'
        onChange={(e) =>setProductCost(e.target.value)} 
        required/><br/><br/>

<label htmlFor="">Photo</label>
        <input 
        type="file" 
        className='form-control'
        onChange={(e) =>setProductPhoto(e.target.files[0])}
        required/><br/><br/>

        <input 
        type="submit" 
        className='btn btn-info'/><br/><br/>
  </form>
      </div>
    </div>
  )
}

export default Addfurniture