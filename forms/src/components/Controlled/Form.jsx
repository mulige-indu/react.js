import React, { useState } from 'react'
import {  toast } from 'react-toastify';
const Form = () => {
    let [UserName,setusername]=useState();
    let [email,setemail]=useState();
    let [password,setpassword]=useState();
    let [address,setaddress]=useState();
    let [gender,setgender]=useState();
    let [skills,setskills]=useState([]);

    let handlegender=(e)=>{
        console.dir(e.target);
        
        setgender(e.target.value)
    }

    let handleSubmit=(e)=>{
        e.preventDefault();
        toast.success("form submited successfull")
        console.log({UserName,email,password,address,gender,skills});
        setusername("")
        setemail("")
        setpassword("")
        setaddress("")
        setgender("")
        setskills("")
    }
    
    let handleskills=(e)=>{
        console.log(e.target);

        let{checked,value}=e.target
        setskills(checked?[...skills,value]:skills.filter((skill)=>{
            return skill != value
        }))
    }
  return <>
    <section className='h-184 w-[100%] flex justify-center items-center'>
        <form action="" onSubmit={handleSubmit} className='border h-100 w-130 p-3 shadow-xl flex flex-col justify-center rounded-2xl gap-3 '>
            <h1 className='flex justify-center items-center font-bold text-4xl'>Controlled Form</h1>
            <div className='flex gap-3'>
                <label>UserName</label  >
                <input type="text" className='border w-[300px] h-8 ' onChange={(e)=>{setusername(e.target.value)}}/>
            </div>
            <div className='flex gap-12'>
                <label  >Email</label >
                <input type="text" className='border w-[300px] h-8 ' onChange={(e)=>{setemail(e.target.value)}}/>
            </div>
            <div className='flex gap-5'>
                <label  >Password</label  >
                <input type="text" className='border w-[300px] h-8 ' onChange={(e)=>{setpassword(e.target.value)}}/>
            </div>
            <div className='flex gap-7'>
                <label  >Address</label   >
                <input type="text" className='border w-[300px] h-8 ' onChange={(e)=>{setaddress(e.target.value)}}/>
            </div>
            <div className='gap-3'>
                <label  >Gender</label    >
                <div className='flex gap-1'>
                    <input type="radio" name='gender' onChange={handlegender} value="Male" checked={gender=="Male"}/>Male
                    <input type="radio" name='gender' onChange={handlegender} value="Female" checked={gender=="Female"}/>Female
                    <input type="radio" name='gender' onChange={handlegender} value="Others" checked={gender=="Others"}/>Others
                </div>
            </div>
            <div>
                <label  >Select skills</label >
                <div className='flex gap-2'> 
                    <input type="checkbox" onChange={handleskills} checked={skills.includes("HTML")} value="HTML" name=""  />HTML
                    <input type="checkbox" onChange={handleskills} checked={skills.includes("CSS")} value="CSS" name=""  />CSS
                    <input type="checkbox" onChange={handleskills} checked={skills.includes("JAVASCRIPT")} value="JAVASCRIPT" name=""  />JAVASCRIPT
                    <input type="checkbox" onChange={handleskills} checked={skills.includes("REACTJS")} value="REACTJS" name=""  />REACTJS
                    </div>
            </div>
            <div className='flex justify-center'>
                <input type="submit" className='border h-10 w-20'/>
            </div>
        </form>
    </section>
  </>
}

export default Form