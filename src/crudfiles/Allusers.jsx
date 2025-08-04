import { useEffect, useState } from "react";
import Search from "./Search";
import axios from "../axios";
import Displayusers from "./Displayusers";

const Allusers = () => {
  let [state, setState] = useState([]);
  let [searchTerm, setSearchTerm] = useState("");

  let handleSearch = (term) => {
    setSearchTerm(term);
  };

  let fetchUsers = async () => {
    let { data } = await axios.get("/users");
    setState(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  let filteredusers = state
    .filter((value) => {
      if (searchTerm === "") {
        return value;
      } else if (
        value.firstname.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return value;
      }
    })
    .map((item) => <Displayusers key={item.id} {...item} />);

  return (
    <div>
      <Search handleSearch={handleSearch} />
      {filteredusers.length === 0 ? (
        <p style={{ color: "#4b2c5e", fontWeight: "bold", marginLeft: "20px" }}>
          No results found
        </p>
      ) : (
        filteredusers
      )}
    </div>
  );
};

export default Allusers;