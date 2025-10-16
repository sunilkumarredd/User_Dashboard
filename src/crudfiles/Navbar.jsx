import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  let navigator = useNavigate()
  let token = localStorage.getItem("TOKEN")

  let handleLogout = () => {
    localStorage.removeItem("TOKEN")
    navigator("/login")
  }

  return (
    <nav>
      <div className="nav-title">User Management Dashboard</div>
      <div className="register-block">
        {
          token ? (
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <Link to='/register' className="nav-btn">Register</Link>
              <Link to='/login' className="nav-btn">Login</Link>
            </>
          )
        }
      </div>
    </nav>
  )
}

export default Navbar
