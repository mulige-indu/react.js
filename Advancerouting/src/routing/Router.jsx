import { createBrowserRouter } from "react-router-dom";
import FetchProducts from "../Product/FetchProducts";
import App from "../App";
import ProductDetails from "../Product/ProductDetails";
import UserDetails from "../User/UserDetails";

let routes=createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                path:"/products",
                index:true,
                element:<FetchProducts/>
            },
            {
                path:"/products/:id",
                element:<ProductDetails/>
            },
            {
                path:"/users/:id",
                element:<UserDetails/>
            }
        ]
    }
])


export default routes