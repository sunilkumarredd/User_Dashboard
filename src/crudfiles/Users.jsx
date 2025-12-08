import { useEffect, useState } from "react";
import axios from "../axios";
import { MdModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";

const Users = () => {
  const [state, setState] = useState([]);
  const navigate = useNavigate();

  function getData() {
    axios.get("http://localhost:4000/users").then((response) => {
      setState(response.data);
    });
  }

  useEffect(() => {
    getData();
  }, []);

  const handleDelete = (id) => {
    axios.delete(`/users/${id}`).then(() => {
      getData();
    });
  };

  // ✅ If no users, show friendly message
  if (state.length === 0) {
    return (
      <section className="userBlock">
        <article className="container no-users">
          <h2>No users found</h2>
          <p>You don’t have any users yet. Click below to create your first user.</p>
          <button onClick={() => navigate("/createuser")}>Create User</button>
        </article>
      </section>
    );
  }

  return (
    <section className="userBlock">
      <article className="container">
        <h1>Users</h1>
        <table>
          <thead>
            <tr>
              <th>FirstName</th>
              <th>LastName</th>
              <th>Age</th>
              <th>City</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {state.map((value) => (
              <tr key={value.id}>
                <td>{value.firstname}</td>
                <td>{value.lastname}</td>
                <td>{value.age}</td>
                <td>{value.city}</td>
                <td>
                  <Link to={`/edituser/${value.id}`}>
                    <MdModeEditOutline />
                  </Link>
                </td>
                <td>
                  <span onClick={() => handleDelete(value.id)}>
                    <MdDelete />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </section>
  );
};

export default Users;
