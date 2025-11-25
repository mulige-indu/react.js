import React from 'react'

const Mes = () => {
  return <>
    <section className=' h-240 flex flex-col justify-center items-center gap-10'>
        <h1 className='flex flex-col justify-center items-center text-[53px] gap-0'>
            <p>We respond to all messages</p>
            <p>within 24 hours.</p>
        </h1>
        <aside className='flex flex-col gap-8'>
            <input type="text" name="" id="" placeholder='Your Name' className='border h-17.5 w-163 text-xl bg-[#fafafa] border-[#abb8c3] px-4'/>
        <input type="text" name="" id="" placeholder='Your E-mail' className='border h-17.5 w-163 text-xl bg-[#fafafa] border-[#abb8c3] px-4'/>
        <input type="text" name="" id="" placeholder='Your Phone' className='border h-17.5 w-163 text-xl bg-[#fafafa] border-[#abb8c3] px-4'/>
        <textarea name="" id="" placeholder='Your Message' className='border h-55 w-163 text-xl bg-[#fafafa] border-[#abb8c3] px-4'></textarea>
        </aside>
        <aside className=' w-163 h-20 flex items-center'>
            <div className='bg-[#137547] h-14 w-42 rounded-[10px] flex justify-center items-center text-white text-[18px]'>Send Now</div>
        </aside>
    </section>
  </>
}

export default Mes