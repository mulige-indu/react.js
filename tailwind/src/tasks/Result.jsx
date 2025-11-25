import React, { Fragment } from 'react'

const Result = () => {
    let re=[
        {
            na:"Reaction",
            n:"80"
        },
         {
            na:"Memory",
            n:"92"
        },
         {
            na:"Verbal",
            n:"61"
        },
         {
            na:"Visual",
            n:"73"
        }
    ]
  return (
    <>
        <section className=' h-[735px] w-100% flex justify-center items-center bg-[#f8f5f0]'>
            <header className=' h-130 w-180 flex bg-white rounded-r-2xl shadow-xl '>
                <aside className=' h-130 w-80 rounded-2xl flex flex-col p-9 items-center text-white bg-blue-600'>
                    <h1 className=' h-15 p-4'>Your Result</h1>
                    <main className='h-40 w-40  flex flex-col rounded-full justify-center items-center bg-blue-800'>
                        <div className='font-semibold text-6xl'>76</div>
                        <div>of 100</div>
                    </main>
                    <h2 className='h-10 p-13'>Great</h2>
                    <h2 className='text-center'>You scored higher than 65% of the people who have taken these tests.</h2>
                </aside>
                <aside className=' h-130 w-100 rounded-r-2xl p-10'>
                    <h1 className='h-10 '>Summary</h1>
                    <header className='flex flex-col gap-5'>
                        {
                            re.map((ele,index)=>{
                                let {na,n}=ele
                                return <Fragment key={index}>
                                    <main className='flex border h-13 rounded-xl p-2 bg-amber-50 w-70'>
                                        <div>{na}</div> 
                                    <div className='flex  w-80  justify-end'>
                                        <div>{n}</div>
                                    <div>/100</div>
                                    </div>
                                    </main>
                                </Fragment>
                            })
                        }
                    </header><br /><br />
                    <button className='border bg-cyan-950 h-10 w-70 rounded-2xl text-white'>continue</button>
                </aside>
            </header>
        </section>
    </>
  )
}

export default Result