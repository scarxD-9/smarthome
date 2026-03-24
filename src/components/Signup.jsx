import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
const [username,setUsername] = useState("")
const [email,setEmail] = useState("")
const [phone,setPhone] = useState("")
const [password,setPassword] = useState("")

//status messages
const[loading,setLoading] = useState("")
const[error,setError] = useState("")
const[success,setSuccess] = useState("")


// submit function
const handleSubmit = async(e) =>{
  e.preventDefault();
   setLoading("please wait...")

   try {
    const formData = new FormData();
 formData.append("username",username)
 formData.append("email",email)
 formData.append("phone",phone)
 formData.append("password",password)

  const response = await axios.post("https://danhyrax.alwaysdata.net/api/signup",formData);

 setSuccess(response.data.success)
   } catch (error) {
    setError(error)
   }
}

  return (
<div className="row justify-content-center">
  <div className="col-md-6 card shadow m-2 p-4 form" id='name'>
  <h1>Sign Up</h1><br/>
  <p>Please fill the details below to create an account..</p>
{/* binding variables */}

 {loading}
 {error}
 {success}
  <form action="" onSubmit={handleSubmit}>
       <label htmlFor="">Username</label>
         <input type="text" placeholder='Enter Username ' className='form-control' onChange={(e)=>setUsername(e.target.value)}/><br/>
       <label htmlFor="">Email</label>
          <input type="email" placeholder='Enter email ' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br/>
       <label htmlFor="">Phone Number</label>
          <input type="tel" placeholder='Enter phone number(254xxxxxxx)' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br/>
       <label htmlFor="">Password</label>
          <input type="password" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br/>
          
          <input type="submit" value="Sign Up" className='btn btn-info text-dark form-control'/><br/><br/>



          <Link to = '/sign in' className=''>Already have account? sign in</Link>

  </form>
  </div>
  </div>
  )
}

export default Signup