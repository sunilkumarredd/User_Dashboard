import { Link ,NavLink,Outlet} from "react-router-dom"
import { Toaster } from "react-hot-toast"
import Navbar from "../crudfiles/Navbar"
const Layout = () => {
  return (
    <>
    <Toaster/>
    <Navbar/>
    <main className="sidebar">
        <section className="layout">
            <ul>
                <li>
                  <NavLink to='/createuser' style={({isActive})=>{
                    return {
                      color:isActive?"#155263":"#ffb5b5",
                      background:isActive?"#d0eef498":"#155263"
                    }
                  }}>Create Users</NavLink>
                  </li>
                <li>
                  <NavLink to='/showusers'style={({isActive})=>{
                    return {
                      color:isActive?"#155263":"#ffb5b5",
                      background:isActive?"#d0eef498":"#155263"
                    }
                  }}>Users</NavLink>
                  </li>
                  <li>
                    <NavLink to='/allusers' style={({isActive})=>{
                    return {
                      color:isActive?"#155263":"#ffb5b5",
                      background:isActive?"#d0eef498":"#155263"
                    }
                  }}>All Users</NavLink>
                  </li>
            </ul>
        </section>
        <Outlet/>
    </main>
    </>
  )
}

export default Layout