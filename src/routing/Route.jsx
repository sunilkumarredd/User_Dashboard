import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";

import CreateUser from "../crudfiles/CreateUser";
import EditUser from "../crudfiles/EditUser";
import Users from "../crudfiles/Users";
import NotFound from "../crudfiles/NotFound";
import Allusers from "../crudfiles/Allusers";

import Login from "../authentication/Login";
import Register from "../authentication/Register";

import PrivateUsers from "../authentication/PrivateUsers";
import Welcome from "../authentication/Welcome";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // DEFAULT PAGE (Welcome)
      {
        index: true,
        element: <Welcome />,
      },

      // PROTECTED ROUTES
      {
        path: "createuser",
        element: (
          <PrivateUsers>
            <CreateUser />
          </PrivateUsers>
        ),
      },
      {
        path: "edituser/:id",
        element: (
          <PrivateUsers>
            <EditUser />
          </PrivateUsers>
        ),
      },
      {
        path: "showusers",
        element: (
          <PrivateUsers>
            <Users />
          </PrivateUsers>
        ),
      },
      {
        path: "allusers",
        element: (
          <PrivateUsers>
            <Allusers />
          </PrivateUsers>
        ),
      },

      // PUBLIC ROUTES
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },

      // CATCH ALL (WRONG URL)
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
