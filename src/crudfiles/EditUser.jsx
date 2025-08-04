// import axios from "axios"
import axios from "../axios"
import { useState,useEffect } from "react"
import toast from "react-hot-toast"
import { useNavigate,useParams } from "react-router-dom"


const EditUser = () => {
  let navigator=useNavigate()
  let {id}=useParams()


  let [state, setState] = useState({
    firstname: "",
    lastname: "",
    age: "",
    city: ""
  })

  let { firstname, lastname, age, city } = state

  let handleChange = (e) => {
    let { name, value } = e.target
    setState({ ...state, [name]: value })
  }

  useEffect(()=>{
     axios.get(`/users/${id}`).then((response)=>{
        setState(response.data)
     })
  },[])

  let handleSubmit=(e)=>{
    e.preventDefault()
    let payload={firstname,lastname,age,city}
    // axios.post("http://localhost:4000/users",payload)
    axios.put(`/users/${id}`,payload)
    navigator("/showusers")
    toast.success("data has been updated")
  }
  return (
    <main className="form-content">
      <section className="inner-content">
        <h1>Edit User</h1>
        <form onSubmit={handleSubmit}> 
          <div className="form-group">
          <label>FirstName</label>
          <input type="text"
           placeholder="enter firstname"
            name="firstname" 
            value={firstname} 
            onChange={handleChange} />
        </div>

          <div className="form-group">
            <label>LasttName</label>
            <input type="text" 
            placeholder="enter lastname" 
            name="lastname" 
            value={lastname} 
            onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input type="number" 
            placeholder="enter age" 
            name="age" 
            value={age} 
            onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>City</label>
            <input type="text" 
            placeholder="enter City" 
            name="city" 
            value={city} 
            onChange={handleChange} />
          </div>
          <div className="form-group">
            <button>Edit User</button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default EditUser