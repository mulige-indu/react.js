import { createBrowserRouter } from "react-router-dom";
import Login from "../Login/Login";
import Register from "../Register/Register";
import App from "../../App";

let routes=createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                index: true,
                element:<Register/>
            },
            {
                path:"/login",
                element:<Login/>
            }
        ]
    }
])
export default routes