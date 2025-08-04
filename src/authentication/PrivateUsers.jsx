import React from 'react'
import Login from './Login'

const PrivateUsers = (props) => {
  let token=localStorage.getItem("TOKEN")
  if(token){
    return props.children
  }else{
    return <Login/>
  }
}

export default PrivateUsers