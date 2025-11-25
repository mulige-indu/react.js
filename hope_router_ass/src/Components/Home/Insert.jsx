import React from 'react'
import home6 from "../assets/home6.jpg"
const Insert = () => {
  return <>
    <section className="border h-130 gap-10 text-white flex flex-col justify-center items-center" style={{ backgroundImage: `url(${home6})`, backgroundSize:'cover', backgroundPosition:"0px"}}>
        <h1 className='text-6xl'>Insert a call to action</h1>
        <p className='w-140 text-2xl text-center'>Think of what you want your visitor to do next. Maybe they should contact you?</p>
        <button className='border-2 rounded-[10px] h-13 w-50 text-[20px]'>Get In Touch</button>
    </section>
  </>
}

export default Insert