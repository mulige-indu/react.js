import React from 'react'
import Form from './components/Controlled/Form'
import Ass1 from './components/Controlled/Ass1'
import Ass2 from './components/Controlled/Ass2'
import Ass3 from './components/Controlled/Ass3'
import Ass4 from './components/Controlled/Ass4'
import Ass5 from './components/Controlled/Ass5'
// import FormOne from './components/UnControlled/FormOne'
// import Ass_form from './components/UnControlled/Ass_form'
// import Ass_from1 from './components/UnControlled/Ass_form1'
// import Ass_form2 from './components/UnControlled/Ass_form2'
// import Ass_from3 from './components/UnControlled/Ass_form3'
// import Ass_form4 from './components/UnControlled/Ass_form4'
import {  ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <>
    <ToastContainer></ToastContainer>
      {/* <FormOne></FormOne>
      <Ass_form></Ass_form>
      <Ass_from1></Ass_from1>
      <Ass_form2></Ass_form2>
      <Ass_from3></Ass_from3>
      <Ass_form4></Ass_form4> */}
      <Form></Form>
      <Ass1></Ass1>
      <Ass2></Ass2>
      <Ass3></Ass3>
      <Ass4></Ass4>
      <Ass5></Ass5>
    </>
    )
}

export default App