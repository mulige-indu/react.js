import React from 'react'
import { FaDiamond } from "react-icons/fa6";
import flora1 from "../assets/flora.jpg"

const Flora = () => {
  return <>
    <section className=' bg-[#eaf3ee] h-132 flex flex-col justify-center items-center gap-8'>
        <div className='flex flex-col justify-center items-center gap-1'>
            <img src={flora1} alt="" className='rounded-full h-20 w-20'/>
        <h1>Ruth A. Flora</h1>
        <div className='flex gap-1'>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
        </div>
        </div>
        <p className='text-[26px] text-center'>You can showcase a client review here. Make it nice <br /> and short, then use this button to send them to <br /> your reviews or services page.</p>
        <h1 className='border-2 h-13 w-60 hover:bg-[#137547] rounded-[10px] flex justify-center items-center text-[17px] font-medium'>What My Clients Say</h1>
    </section>
  </>
}

export default Flora