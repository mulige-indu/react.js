import {BrowserRouter, Route, Routes} from "react-router-dom"
import NavBar from "../Components/NavBar"
import Home from "../Components/Home"
import Login from "../Components/Login"
import Register from "../Components/Register"
import Contact from "../Components/Contact"
import About from "../Components/About"
import NotFound from "../Components/NotFound"
const Routing = () => {
  return <>
    <BrowserRouter>
        <NavBar/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
    </BrowserRouter>
  </>
}

export default Routing