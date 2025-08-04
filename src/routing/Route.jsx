import { createBrowserRouter } from "react-router-dom";
import Layout from './Layout'
import CreateUser from '../crudfiles/CreateUser'
import EditUser from '../crudfiles/EditUser'
import Users from '../crudfiles/Users'
import NotFound from '../crudfiles/NotFound'
import Allusers from "../crudfiles/Allusers";
import Login from '../authentication/Login'
import Register from '../authentication/Register'
import PrivateUsers from "../authentication/PrivateUsers";

export const router=createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[
                {
                    path:"/createuser",
                    element:<PrivateUsers><CreateUser/></PrivateUsers>
                },
                {
                    path:"/edituser/:id",
                    element:<EditUser/>
                },
                {
                    path:"/showusers",
                    element:<PrivateUsers><Users/></PrivateUsers>
                },
                {
                    path:"/allusers",
                    element:<PrivateUsers><Allusers/></PrivateUsers>
                },
                {
                    path:"/register",
                    element:<Register/>
                },
                {
                   path:"/login",
                   element:<Login/>
                },
                {
                    path:"*",
                    element:<NotFound/>
                }
            ]
        }
    ]
)