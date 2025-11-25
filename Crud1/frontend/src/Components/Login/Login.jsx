import React, { useState } from 'react'

const Login = () => {
        let [Email,setEmail]=useState();
        let [Password,setPassword]=useState();
    
        let handleSubmit=(e)=>{
            e.preventDefault();
            console.log(Email,Password);
            
            let details=JSON.stringify({Email,Password})
            fetch("http://localhost:3000/details",{
                method:"post",
            headers:{
              "Content-Type":"application/json",
            },
            body:details
            })
    
            setEmail("");
            setPassword("");
        }
  return <>
    <section className='flex flex-col justify-center items-center gap-8  h-130 '>
        <main className='text-[60px] text-cyan-900 font-bold'>Login Form</main>
        <form action="" onSubmit={handleSubmit} className='flex flex-col p-10 h-60 w-120 gap-7 rounded-2xl shadow-2xl shadow-cyan-400 bg-linear-to-r from-cyan-500 to-blue-500'>
           
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700 '>Email :</label>
                <input type="email" onChange={(e)=>{setEmail(e.target.value)}} className='bg-fuchsia-600 rounded-[8px] px-5'/>
            </div>
            <div className='flex gap-3'>
                <label className='font-bold text-2xl text-green-700 '>Password :</label>
                <input type="password" onChange={(e)=>{setPassword(e.target.value)}} className='bg-fuchsia-600 rounded-[8px] px-5'/>
            </div>
            <div className='flex justify-center items-center'>
                <input type="submit"  className=' h-10 w-20 text-[17px] rounded-[8px] text-white bg-amber-900'/>
            </div>
        </form>
    </section>
  </>
}

export default Login