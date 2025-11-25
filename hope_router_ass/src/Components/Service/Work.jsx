import React from 'react'
import ser5 from "../assets/ser5.jpg"
const Work = () => {
  return <>
    <section className="border h-130 gap-10 text-white flex flex-col justify-center items-center" style={{ backgroundImage: `url(${ser5})`, backgroundSize:'cover', backgroundPosition:"0px"}}>
            <h1 className='text-6xl'>Work with me</h1>
            <p className='w-140 text-2xl text-center'>Send me a message to discuss your needs.</p>
            <button className='border-2 hover:bg-[#137547] rounded-[10px] h-13 w-50 text-[20px]'>Get In Quote</button>
        </section>
  </>
}

export default Work