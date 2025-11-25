import React from 'react'
import { FaDiamond } from "react-icons/fa6";
import Astrid1 from "../assets/Astrid.jpg"

const Astrid = () => {
  return <>
    <section className=' bg-[#eaf3ee] h-132 flex flex-col justify-center items-center gap-8'>
        <div className='flex flex-col justify-center items-center gap-1'>
            <img src={Astrid1} alt="" className='rounded-full h-20 w-20'/>
        <h1>Astrid Hartman</h1>
        <div className='flex gap-1'>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
            <FaDiamond className='h-3 w-3 text-[#137547]'/>
        </div>
        </div>
        <p className='text-[26px] text-center'>Excellent tutorial, one of the best I've seen and I <br /> sorely needed this step-by-step instruction.<br /> Thank you!</p>
        <h1 className='border-2 h-13 w-60 hover:bg-[#137547] rounded-[10px] flex justify-center items-center text-[17px] font-medium'>What My Clients Say</h1>
    </section>
  </>
}

export default Astrid