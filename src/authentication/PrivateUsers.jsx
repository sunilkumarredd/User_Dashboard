import { Navigate } from "react-router-dom";

const PrivateUsers = ({ children }) => {
  const token = localStorage.getItem("TOKEN");

  if (!token) {
    return <Navigate to="/" replace />;  // ALWAYS go to Welcome (index route)
  }

  return children;
};

export default PrivateUsers;
