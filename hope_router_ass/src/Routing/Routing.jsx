import {BrowserRouter, Route, Routes} from "react-router-dom"
import Home from "../Components/Home/Home"
import Contact from "../Components/Contact/Contact"
import About from "../Components/About/About"
import Service from "../Components/Service/Service"
import NotFound from "../Components/NotFound/NotFound"
const Routing = () => {
  return <>
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/services" element={<Service/>}/>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
    </BrowserRouter>
  </>
}

export default Routing