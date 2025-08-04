import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  let navigator=useNavigate()
  let token=localStorage.getItem("TOKEN")
  let handleLogout=()=>{
    localStorage.removeItem("TOKEN")
    navigator("/login")
  }
  return (
    <nav>
        <div>
            <span className='crud'>Crud</span>
                <span className='oper'>operations</span>
        </div>
        <div className="register-block">
          {
            token?(
              <div className="form-group">
                <button onClick={handleLogout}>logout</button>
              </div>
            ): <div className="register-login">
              <Link to='/register'>Register</Link>
              <Link to='/login'>Login</Link> 
            </div>
          }
        </div>
    </nav>
  )
}

export default Navbar