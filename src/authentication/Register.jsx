import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  let navigator=useNavigate()
  let [registerData,setRegusterData]=useState({
    email:"",
    password:"",
    profpic:""
  })
  let {email,password,profpic}=registerData

  let handleChange=(e)=>{
    let {name,value}=e.target
    setRegusterData({...registerData,[name]:value})
  }
  let handleSubmit= async (e)=>{
    e.preventDefault()
    let payload={email,password,profpic}
    await axios.post("http://localhost:5000/registerusers",payload)
    navigator("/login")
    toast.success("registerd successfully")
  }
  return (
    <section className="form-content">
   <main className='inner-content'>
    <h1>Register</h1>
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Email</label>
        <input type="email" placeholder='enter email' name='email' value={email} onChange={handleChange}/>
      </div>
      <div className="form-group">
        <label>Password</label>
        <input type="password" placeholder='enter password' name='password' value={password}
        onChange={handleChange}/>
      </div>
      <div className="form-group">
        <label>Profile Pic</label>
        <input type="text" placeholder='enter pic url' name='profpic' value={profpic} onChange={handleChange}/>
      </div>
      <div className="form-group">
      <button>Register</button>
      </div>
    </form>
   </main>
   </section>
  )
}

export default Register