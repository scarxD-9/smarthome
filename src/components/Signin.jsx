import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate} from 'react-router-dom'

const Signin = () => {
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")

  // STATUS MESSAGES
  const[loading,setLoading]= useState("")
  const[error,setError] = useState("")
  const[success,setSuccess]= useState("")
  
  // navigation
  const navigate=useNavigate()
  const handleSignin = async(e) => {
  e.preventDefault();
  setLoading("Please wait....")

  try {
    // retrieving user data
    const formData = new FormData();
    formData.append("email",email)
    formData.append("password",password)

    // adding base url

    const response = await axios.post("https://danhyrax.alwaysdata.net/api/signin",formData);
    if (response.data.user){
      setSuccess(response.data.message)
      setLoading("")
      localStorage.setItem("user",JSON.stringify(response.data.user))
      // navigation on successful signin
      navigate("/")
    }
  } catch (error) {
    setError(error)
  }
   
  }
  return (
    <div className="row justify-content-center">
      <div className="col-md-6 card shadow m-2 p-4 form" id='name'>
        <h1>Sign In</h1>
        {/* binding variables */}
        {loading}
        {error}
        {success}
        <form action="" onSubmit={(handleSignin)}>
          <label htmlFor="">Email</label>
          <input type='email' placeholder='Enter your email' className='form-control text-dark bg-info' onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
          <label htmlFor="">Password</label>
          <input type='password'placeholder='Enter your password' className='form-control text-dark bg-info' onChange={(e)=>setPassword(e.target.value)}/><br/><br/>
          <p>Don't have an account ?<Link to = "/signup"> Signup</Link></p>
        </form>
      </div>
    </div>
  )
}

export default Signin