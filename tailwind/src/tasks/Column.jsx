import React from 'react'

const Column = () => {
  return (
    <>
            <header className=' h-14 flex justify-between items-center px-22'>
                <h1 className='text-2xl font-bold'>galleria.</h1>
                <h1 className='text-[14px]'> START SLISESHOW</h1></header>
            <div className='px-8'>
              <hr className='border w-[1440px] px-6'/>
            </div>
        <section className='flex gap-8 h-[1100px] px-20 py-10'>
           <main className=' h-169 w-96 flex flex-col gap-8 relative'>
            <div><img src="https://cdn.pixabay.com/photo/2025/06/16/14/06/ring-necked-parakeet-9663360_1280.jpg" alt="" className='h-60 w-[100%]'/>
             
            </div>
            <div><img src="https://cdn.pixabay.com/photo/2025/04/28/17/02/acacia-9565430_1280.jpg" alt="" className='h-50 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/06/14/21/41/ladybug-9660338_1280.jpg" alt="" className='h-50 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/05/22/20/52/barn-9616520_1280.jpg" alt="" className='h-70 w-[100%]'/></div>
           </main>
           <main className=' h-169 w-96 flex flex-col gap-8'>
            <div><img src="https://cdn.pixabay.com/photo/2025/05/30/17/15/mountain-9631829_1280.jpg" alt="" className='h-70 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2022/10/11/18/53/autumn-7514966_1280.jpg" alt="" className='h-50 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/04/05/11/06/water-drops-9515029_1280.jpg" alt="" className='h-30 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/05/26/10/27/rock-9622937_1280.jpg" alt="" className='h-80 w-[100%]'/></div>
           </main>
           <main className=' h-169 w-96 flex flex-col gap-8'>
            <div><img src="https://cdn.pixabay.com/photo/2025/05/23/08/54/girl-9617241_1280.png" alt="" className='h-60 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/05/31/20/23/trees-9634157_1280.jpg" alt="" className='h-50 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/04/22/09/32/daisy-9549631_1280.jpg" alt="" className='h-70 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2023/12/21/13/49/ferris-wheel-8461874_1280.jpg" alt="" className='h-70w-[100%]0'/></div>
           </main>
           <main className=' h-169 w-96 flex flex-col gap-8'>
            <div><img src="https://cdn.pixabay.com/photo/2025/05/25/14/49/lion-9621594_1280.jpg" alt="" className='h-80 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/02/22/13/12/seeds-9424096_1280.jpg" alt="" className='h-50 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/05/08/11/15/swan-9587142_1280.jpg" alt="" className='h-40 w-[100%]'/></div>
            <div><img src="https://cdn.pixabay.com/photo/2025/04/03/04/41/ai-generated-9510467_1280.jpg" alt="" className='h-60 w-[100%]'/></div>
           </main>
        </section>
    </>
  )
}

export default Column