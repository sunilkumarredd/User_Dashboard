// import axios from "axios"
import axios from "../axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"


const CreateUser = () => {
  let navigator=useNavigate()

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

  let handleSubmit=(e)=>{
    e.preventDefault()
    let payload={firstname,lastname,age,city}
    // axios.post("http://localhost:4000/users",payload)
    axios.post("/users",payload)
    navigator("/showusers")
    toast.success("User has been created")
  }
  return (
    <main className="form-content">
      <section className="inner-content">
        <h1>Create User</h1>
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
            <button>Create User</button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default CreateUser