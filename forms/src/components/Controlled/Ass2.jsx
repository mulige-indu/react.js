import React, { useState } from 'react'

const Ass2 = () => {
    let [Name,setname]=useState();
    let [Father,setfather]=useState();
    let [mother,setmother]=useState();
    let [phone,setphone]=useState();
    let [email,setemail]=useState();
    let [gender,setgender]=useState();
    let [dob,setdob]=useState();
    let [address,setaddress]=useState();
    let [course,setcourse]=useState([]);
    let [photo,setphoto]=useState();

    let handlegender=(e)=>{
        setgender(e.target.value)
    }

    let handleSubmit=(e)=>{
        e.preventDefault();
        console.log(Name,Father,mother,phone,email,gender,dob,address,course,photo);
        setname("")
        setfather("")
        setmother("")
        setphone("")
        setemail("")
        setgender("")
        setdob("")
        setaddress("")
        setcourse("")
        setphoto("")
    }
    
    let handlecourse=(e)=>{
        console.log(e.target);

        let{checked,value}=e.target
        setcourse(checked?[...course,value]:course.filter((course)=>{
            return course != value
        }))
    }
  return <>
    <section className='h-184 w-[100%] flex justify-center items-center '>
        <form action="" onSubmit={handleSubmit} className='text-gray-900 bg-conic/decreasing from-violet-500 via-lime-700 to-violet-500 h-170 w-180 p-3 shadow-xl shadow-cyan-800 flex flex-col justify-center rounded-2xl gap-5 '>
            <h1 className='flex justify-center items-center font-bold text-4xl'>Registration Form</h1>
            <div className='flex gap-23'>
                <label htmlFor="">Name :</label>
                <input type="text" className='border w-[300px] h-8 ' placeholder='Enter full name' onChange={(e)=>{setname(e.target.value)}}/>
            </div>
            <div className='flex gap-8'>
                <label htmlFor="">Father's Name :</label>
                <input type="text" className='border w-[300px] h-8 '  onChange={(e)=>{setfather(e.target.value)}}/>
            </div>
            <div className='flex gap-6'>
                <label  >Mother's Name :</label  >
                <input type="text" className='border w-[300px] h-8 ' onChange={(e)=>{setmother(e.target.value)}}/>
            </div>
            <div className='flex gap-7'>
                <label  >Phone Number :</label   >
                <input type="tel" className='border w-[300px] h-8 '  onChange={(e)=>{setphone(e.target.value)}}/>
            </div>
            <div className='flex gap-24'>
                <label  >Email :</label   >
                <input type="email" className='border w-[300px] h-8 ' placeholder='name@gmail.com' onChange={(e)=>{setemail(e.target.value)}}/>
            </div>
            <div className='flex gap-20'>
                <label  >Gender :</label    >
                <div className='flex gap-2'>
                    <input type="radio" name='gender' onChange={handlegender} value="Male" checked={gender=="Male"}/>Male
                    <input type="radio" name='gender' onChange={handlegender} value="Female" checked={gender=="Female"}/>Female
                    <input type="radio" name='gender' onChange={handlegender} value="Others" checked={gender=="Others"}/>Others
                </div>
            </div>
            <div className='flex gap-10'>
                <label  >Date Of Birth :</label   >
                <input type="date" className='border w-[300px] h-8 ' onChange={(e)=>{setdob(e.target.value)}}/>
            </div>
            <div className='flex gap-19'>
                <label  >Address :</label   >
                <textarea className='border w-[300px] h-14 ' onChange={(e)=>{setdob(e.target.value)}}></textarea>
            </div>
            <div className='flex gap-21'>
                <label  >Course :</label >
                <div className='flex gap-2'> 
                    <input type="checkbox" onChange={handlecourse} checked={course.includes("CSS")} value="CSS" name=""  />CSS
                    <input type="checkbox" onChange={handlecourse} checked={course.includes("JAVASCRIPT")} value="JAVASCRIPT" name=""  />JAVASCRIPT
                    <input type="checkbox" onChange={handlecourse} checked={course.includes("HTML")} value="HTML" name=""  />HTML
                    <input type="checkbox" onChange={handlecourse} checked={course.includes("REACTJS")} value="REACTJS" name=""  />REACTJS
                    </div>
            </div>
            <div className='flex gap-23'>
                <label  >Photo :</label   >
                <input type="image" className='border-amber-400 w-[300px] h-8 ' onChange={(e)=>{setphoto(e.target.value)}}/>
            </div>
            <div className='flex justify-center gap-30  '>
                <input type="submit" className=' bg-emerald-700 h-10 w-20'/> 
                <input type="reset" className='bg-fuchsia-600 h-10 w-20' />
            </div>
        </form>
    </section>
  </>
}

export default Ass2