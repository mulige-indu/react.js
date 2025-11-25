import App from "../../App"
import AllCourses from "../AllCourses/AllCourses"
import CreateCourse from "../CreateCourse/CreateCourse"
import { createBrowserRouter} from "react-router-dom"
import EditCourse from "../EditCourse/EditCourse"
import MyCart from "../Mycart/MyCart"
let routes =createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                index: true,
                element: <AllCourses/>
            },
            {
                path:"/allcourose",
                element:<AllCourses/>
            },
            {
                path: "/createcourose",
                element:<CreateCourse/>
            },
            {
                path: "/editecourse/:id",
                element:<EditCourse/>
            },
            {
                path:"/mycart",
                element:<MyCart/>
            }
        ]
    }
])
export default routes