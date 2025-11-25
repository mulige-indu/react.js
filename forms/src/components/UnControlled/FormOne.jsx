import React from 'react'
import { useRef } from 'react'

const FormOne = () => {
    let userref=useRef();
    let emailRef=useRef();
    let passRef=useRef();
    let addressref=useRef();
    let streamref=useRef()

    let handleSubmit=(e)=>{
        e.preventDefault();
        // console.log(userref.current.value);
        // console.log(emailRef.current.value);
        // console.log(passRef.current.value);
        let username=userref.current.value
        let email=emailRef.current.value
        let password=passRef.current.value
        let address=addressref.current.value
        
        addressref.current.value
        let stream=streamref.current.value
        console.log({username,email,password,address,stream})
        passRef.current.value = "";
        emailRef.current.value = "";
        userref.current.value = "";
        addressref.current.value = "";
        streamref.current.value = "";
    }
  return <>
    <section className='w-[540px] bg-black text-teal-200 mx-auto mt-3 rounded-2xl p-5'>
        <h1 className='text-center text-4xl'>Uncontrolled Form In React</h1>
        <form onSubmit={handleSubmit} action="" className='flex flex-col mt-7 gap-3'>
            <div className='flex flex-col'>
                <label htmlFor="username">UserName</label>
                <input type="text" name="" id="username" ref={userref} className='p-1 outline-0 border-2 border-gray-200 rounded-xl'/>
            </div>
            <div className='flex flex-col'>
                <label htmlFor="email">Email</label>
                <input type="email" name="" ref={emailRef} id="email" className='p-1 outline-0 border-2 border-gray-200 rounded-xl'/>
            </div>
            <div className='flex flex-col'>
                <label htmlFor="password">Password</label>
                <input type="password" name="" ref={passRef} id="password" className='p-1 outline-0 border-2 border-gray-200 rounded-xl'/>
            </div>
            <div className='flex flex-col mx-auto'>
                <label htmlFor="">Address</label>
                <textarea name="" ref={addressref} id="address" className='p-1 outline-0 border-2 border-gray-200 rounded-xl'></textarea>
            </div>
            <div>
                <label htmlFor="">Select Branch</label>
                <select name="" ref={streamref} id="stream" className='p-1 outline-0 border-2 border-gray-200 rounded-xl'>
                    <option className='bg-black' value="" hidden>SELECT THE BRANCEH</option>
                    <option className='bg-black' value="CSE">CSE</option>
                    <option className='bg-black' value="IT">IT</option>
                    <option className='bg-black' value="CIVIL">CIVIL</option>
                    <option className='bg-black' value="ECE">ECE</option>
                </select>
            </div>
            <div className='flex flex-col mx-auto'>
                <input type="submit" name="" className='p-1 outline-0 bg-gray-800 px-[10px] py-[2px] text-white'/>
            </div>
        </form>
    </section>
  </>
}

export default FormOne