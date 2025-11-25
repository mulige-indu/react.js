import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const CreateCourse = () => {

  let navigate=useNavigate()

 let [title, settitle] = useState("");
let [trainer, settrainer] = useState([]);
let [fees, setfees] = useState("");
let [Duraction, setduration] = useState("");
let [location, setlocation] = useState("");
let [subjects, setsubjects] = useState([]);
let [image, setimg] = useState("");

  let handlesubmit=(e)=>{
    e.preventDefault();
    console.log({title,trainer,fees,Duraction,location,subjects,image});
    
    let course=JSON.stringify({title,trainer,subjects,fees,Duraction,location,image})
      fetch("http://localhost:3000/courses",{
        method:"post",
        headers:{
          "Content-Type":"application/json",
        },
        body:course
      })
      // navigate('/allcourose')
    settitle(" ");
    settrainer([]);
    setfees("");
    setduration("");
    setlocation("");
    setsubjects([]);
    setimg("")

  }

  let handlesub=(e)=>{
    let {checked,value}=e.target;
    setsubjects(checked?[...trainer,value]:trainer.filter((t)=>{
      return t !=value
    }))
  }
  return <>
      <section className='flex justify-center items-center h-150 '>
        <form action="" onSubmit={handlesubmit} className='rounded-[8px] shadow-2xl h-125 p-10 w-150 flex flex-col gap-8 bg-linear-to-r from-cyan-500 to-blue-500'>
            <div className='flex gap-2'>
                <label htmlFor="">Image :</label>
                <input type="text" className='rounded-[8px] flex px-4 bg-linear-65 from-purple-500 to-pink-500' onChange={(e)=>{setimg(e.target.value)}}/>
              </div>  
            <div className='flex gap-2'>
              <label htmlFor="">Title :</label>
              <input type="text"   className='rounded-[8px] flex px-4 bg-linear-65 from-purple-500 to-pink-500' onChange={(e)=>{settitle(e.target.value)}}/>
            </div>
            <div className='flex gap-2'>
              <label htmlFor="">Trainer :</label>
              <select onChange={(e)=>{settrainer(e.target.value)}} className='flex px-4 rounded-[8px] bg-linear-65 from-purple-500 to-pink-500'>
                <option value="select">Select</option>
                <option value="Reshma">Reshama</option>
                <option value="PREM">Prem</option>
                <option value="PAVAN">Pavan</option>
                <option value="YOGI">Yogi</option>
              </select>
            </div>
            <div className='flex gap-2'>
              <label htmlFor="">Fees :</label>
              <input type="number" onChange={(e)=>{setfees(e.target.value)}} className='flex rounded-[8px] bg-linear-65 from-purple-500 to-pink-500 w-22 px-2'/>
            </div>
            <div className='flex gap-2'>
              <label htmlFor="">Duration :</label>
              <input type="text" value={Duraction} onChange={(e)=>{setduration(e.target.value)}} className='flex rounded-[8px] bg-linear-65 from-purple-500 to-pink-500 w-21 px-2'/>
            </div>
            <div className='flex gap-2'>
              <label htmlFor="">Location</label>
              <select onChange={(e)=>{setlocation(e.target.value)}} className='flex px-4 rounded-[8px] bg-linear-65 from-purple-500 to-pink-500'>
                <option value="select">Select</option>
                <option value="">Punjagutta</option>
                <option value="">Dilsuknagar</option>
                <option value="">KBHP</option>
                <option value="">JNTUH</option>
              </select>
            </div>
            <div className='flex gap-2'>
              <label htmlFor="">Subjects :</label>
              <aside className='flex gap-2'>
                <input type="checkbox" onChange={handlesub} name="" checked={subjects.includes("HTML")} value="HTML"/>HTML
                <input type="checkbox" onChange={handlesub} name="" checked={subjects.includes("CSS")} value="CSS"/>CSS
                <input type="checkbox" onChange={handlesub} name="" checked={subjects.includes("JS")} value="JS"/>JS
                <input type="checkbox" onChange={handlesub} name="" checked={subjects.includes("JAVA")} value="jAVA"/>jAVA
              </aside>
            </div>
            
            <div className='flex justify-center items-center'>
              <input type="submit"  className=' h-10 w-20 rounded-[8px] bg-linear-65 from-green-500 to-pink-500'/>
            </div>
        </form>
      </section>
  </>
}

export default CreateCourse