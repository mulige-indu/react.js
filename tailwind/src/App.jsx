import React from "react"
import NavBar from "./NavBar"
import Profile from "./profile"
import AgeCalcultor from "./tasks/AgeCalcultor"
import Result from "./tasks/Result"
import Column from "./tasks/Column"
import Example from "./tasks/Example"
import Form from "./tasks/Form"
import Faqs from "./tasks/Faqs"
import Feedback from "./tasks/FeedBack"
import Equilibrium from "./tasks/Equilibrium"
import Testimonial from "./tasks/Testimonial"
import { ToastContainer} from 'react-toastify';
let App=()=>{
  return<>
    <ToastContainer></ToastContainer>
    {/* <h1 className='text-red-500 bg-black text-center font-bold'>Welcome to tailwindcss class</h1> */}
    {/* <NavBar></NavBar> */}
    {/* <Profile></Profile> */}
    {/* <Column></Column>
    <Example></Example> */}
    <Form></Form>
     {/* <AgeCalcultor></AgeCalcultor>
    <Result></Result> 
    <Faqs></Faqs>
    <Feedback></Feedback>
    <Equilibrium></Equilibrium>
    <Testimonial></Testimonial>  */}
  </>
} 
export default App