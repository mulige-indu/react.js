import { createBrowserRouter, Router } from "react-router-dom"
import App from "../App"
import Home from "../Pages/Home"
import Login from "../Pages/Login"
import About from "../Pages/About"
import Contact from "../Pages/Contact"
import Register from "../Pages/Register"
import NotFound from "../helper/NotFound"
let routes =createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                index: true,
                element: <Home/>
            },
            {
                path: "/login",
                element:<Login/>
            },
            {
                path: "/about",
                element:<About/>
            },
            {
                path: "/contact",
                element:<Contact/>
            },
            {
                path: "/register",
                element:<Register/>
            },
            
        ]
    },
    {
        path:"*",
        element:<NotFound></NotFound>
    }
])
export default routes