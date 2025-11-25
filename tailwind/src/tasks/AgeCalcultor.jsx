import React, { Fragment } from 'react'

const AgeCalcultor = () => {
    let day=[
        {
            mon:"DAY",
            year:"DD"
        },
         {
             mon:"MONTH",
            year:"MM"
        },
         {
            mon:"YEAR",
            year:"YYYY"
        }
    ]
    let date=[
        {
            a:"year",
            b:"38"
        },
        {
            a:"month",
            b:"3"
        },
        {
            a:"day",
            b:"26"
        }
    ]
  return (
    <section className='border h-[735px] w-100% flex justify-center items-center bg-[#f8f5f0]'>
        <header className='border h-[400px] w-[500px] rounded-2xl rounded-br-[150px] p-10 bg-white'>
            <div className='flex'>
                {day.map((age,index)=>{
                    let {mon,year}=age
                    return<Fragment key={index}>
                            <div>
                                <div className=' w-30 h-5 text-[10px] p-1 font-semibold text-gray-400'>{mon}</div>
                            <div className='border w-20 h-10 p-1 rounded-xl font-bold text-gray-400'>{year}</div>
                            </div>
                    </Fragment>
                })}

            </div><br />
            <aside className='flex p-2'>
                <div className='w-200 h-1 flex justify-center items-center bg-blue-900 '></div><br />
            </aside>
                <aside>
                    
                    <div>
                    {
                        date.map((d,index)=>{
                            let {a,b}=d
                            return<Fragment key={index}>
                                
                                    <div  className='flex'>
                                      <div className='text-5xl font-bold text-blue-900 p-3'>{b}</div>
                                <div className='text-6xl font-bold'>{a}</div>
                                    </div>
                            </Fragment>
                        })
                    }
                </div>
                </aside>
        </header>
    </section>
  )
}

export default AgeCalcultor