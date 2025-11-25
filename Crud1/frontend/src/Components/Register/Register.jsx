import React, { useState } from 'react'

const Register = () => {
    let [Id,setId]=useState();
    let [Name,setName]=useState();
    let [Email,setEmail]=useState();
    let [Password,setPassword]=useState();
    let [Address,setAddress]=useState();
    let [Contact,setContact]=useState();

    let handleSubmit=(e)=>{
        e.preventDefault();
        console.log(Id,Name,Email,Password,Address,Contact);
        
        let details=JSON.stringify({Id,Name,Email,Password,Address,Contact})
        fetch("http://localhost:3000/details",{
            method:"post",
        headers:{
          "Content-Type":"application/json",
        },
        body:details
        })

        setId("");
        setName("");
        setEmail("");
        setPassword("");
        setAddress("");
        setContact("");
    }
  return <>
    <section className='flex flex-col justify-center items-center gap-8  h-169 '>
        <main className='text-[60px] text-cyan-900 font-bold'>Register Form</main>
        <form action="" onSubmit={handleSubmit} className='flex flex-col p-10 h-120 w-120 gap-7 rounded-2xl shadow-2xl shadow-cyan-400 bg-linear-to-r from-cyan-500 to-blue-500'>
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700'>Id : </label>
                <input type="text" onChange={(e)=>{setId(e.target.value)}} className=' rounded-[8px] px-5 bg-fuchsia-600'/>
            </div>
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700 '>Name :</label>
                <input type="text" onChange={(e)=>{setName(e.target.value)}} className='bg-fuchsia-600 rounded-[8px] px-5'/>
            </div>
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700 '>Email :</label>
                <input type="email" onChange={(e)=>{setEmail(e.target.value)}} className='bg-fuchsia-600 rounded-[8px] px-5'/>
            </div>
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700 '>Password :</label>
                <input type="password" onChange={(e)=>{setPassword(e.target.value)}} className='bg-fuchsia-600 rounded-[8px] px-5'/>
            </div>
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700 '>Address :</label>
                <input type="text" onChange={(e)=>{setAddress(e.target.value)}} className='bg-fuchsia-600 rounded-[8px] px-5'/>
            </div>
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700 '>Contact :</label>
                <input type="number" onChange={(e)=>{setContact(e.target.value)}} className='bg-fuchsia-600 rounded-[8px] px-5'/>
            </div>
            <div className='flex justify-center items-center'>
                <input type="submit"  className=' h-10 w-20 text-[17px] rounded-[8px] text-white bg-amber-900'/>
            </div>
        </form>
    </section>
  </>
}

export default Register