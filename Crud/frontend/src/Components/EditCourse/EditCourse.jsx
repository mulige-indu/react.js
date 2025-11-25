import React, { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom';

const EditCourse = () => {
  let { id } = useParams()
    let loc = useLocation();

     console.log(loc.state);
    let { title: coursetitle, Duraction: cduration, trainers: ctrainers, subjects: asubjects, fees: fee, location: address, img: imgurl } = loc.state

    console.log(coursetitle)

    let navigate = useNavigate();
    let [title,settitle]=useState(coursetitle);
    let [trainer,settrainer]=useState(ctrainers);
    let [fees,setfees]=useState(fee);
    let [Duraction,setduration]=useState(cduration);
    let [location,setlocation]=useState(address);
    let [subjects,setsubjects]=useState(asubjects);
    let [image,setimg]=useState(imgurl)
  
    let handlesubmit=async(e)=>{
      e.preventDefault();
      console.log({title,trainer,fees,Duraction,location,subjects,image});
      console.log("handlesubmit method.....")
      let course=JSON.stringify({title,trainer,subjects,fees,Duraction,location,subjects,image})
      let res=await  fetch(`http://localhost:3000/courses/${id}`,{
          method:"PATCH",
          headers:{
            "Content-Type":"application/json",
          },
          body:course
        })
        navigate("/allcourose")
      settitle("");
      settrainer("");
      setfees("");
      setduration("");
      setlocation("");
      setsubjects("");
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
                <input type="text"  className='rounded-[8px] flex px-4 bg-linear-65 from-purple-500 to-pink-500' onChange={(e)=>{setimg(e.target.value)}}/>
              </div>
              <div className='flex gap-2'>
                <label htmlFor="">Title :</label>
                <input type="text" value={title} className='rounded-[8px] flex px-4 bg-linear-65 from-purple-500 to-pink-500' onChange={(e)=>{settitle(e.target.value)}}/>
              </div>
              <div className='flex gap-2'>
                <label htmlFor="">Trainer :</label>
                <select onChange={(e)=>{settrainer(e.target.value)}} className='flex px-4 rounded-[8px] bg-linear-65 from-purple-500 to-pink-500'>
                  <option value="select">Select</option>
                  <option value="">Reshama</option>
                  <option value="">Prem</option>
                  <option value="">Pavan</option>
                  <option value="">Yogi</option>
                </select>
              </div>
              <div className='flex gap-2'>
                <label htmlFor="">Fees :</label>
                <input type="number" value={fees} onChange={(e)=>{setfees(e.target.value)}} className='flex rounded-[8px] bg-linear-65 from-purple-500 to-pink-500 w-22 px-2'/>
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
                  <input type="checkbox" onChange={handlesub} checked={subjects.includes("HTML")} value="HTML"/>HTML
                  <input type="checkbox" onChange={handlesub} checked={subjects.includes("CSS")} value="CSS"/>CSS
                  <input type="checkbox" onChange={handlesub}  checked={subjects.includes("JS")} value="JS"/>JS
                  <input type="checkbox" onChange={handlesub}  checked={subjects.includes("JAVA")} value="jAVA"/>jAVA
                </aside>
              </div>
              
              <div className='flex justify-center items-center'>
                <input type="submit"  className=' h-10 w-20 rounded-[8px] bg-linear-65 from-green-500 to-pink-500'/>
              </div>
          </form>
        </section>
    </>
}

export default EditCourse