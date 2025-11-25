import { GoHomeFill } from "react-icons/go";
import { PiArrowsDownUpFill } from "react-icons/pi";
import { PiChartDonutFill } from "react-icons/pi";
import { CiPenpot } from "react-icons/ci";
import { PiReceipt } from "react-icons/pi";
import { Fragment } from "react";
import { PiArrowFatLinesLeftThin } from "react-icons/pi";


let Finance=()=>{
    let over=[
        {
            bal:"Current Balance",
            rup:"$4,836.00"
        },
        {
            bal:"Income",
            rup:"$3,814.25"
        },
        {
            bal:"Expenses",
            rup:"$1,700.50"
        }
    ]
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
    return<>
        <section className=" h-[1100px] flex">
            <aside className=" h-full w-[330px] bg-black rounded-r-[18px] text-white">
                <h1 className="h-35 font-bold text-4xl p-10">finance</h1>
                <ul>
                    <li className="flex h-15 border p-3 border-white w-70 font-semibold text-[18px] rounded-r-2xl bg-white text-black"><GoHomeFill className=" h-6 w-14 text-green-800"/> Overview</li>
                    <li className="flex h-15 p-3 font-semibold text-[18px]"><PiArrowsDownUpFill className=" h-6 w-14 "/> Transactions</li>
                    <li className="flex h-15 p-3 font-semibold text-[18px]"><PiChartDonutFill className=" h-6 w-14 "/> Budgets</li>
                    <li className="flex h-15 p-3 font-semibold text-[18px]"><CiPenpot className=" h-6 w-14 "/> Pots</li>
                    <li className="flex h-15 p-3 font-semibold text-[18px]"><PiReceipt className=" h-6 w-14 "/> Recurring Bills</li><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
                    <li className="flex h-15 p-3 font-semibold text-[18px]"><PiArrowFatLinesLeftThin className=" h-6 w-14 "/>Minimize Menu</li>
                </ul>
            </aside>
            <aside className=" h-full w-[1300px] bg-[#f8f5f0] p-11">
                <h1 className=" h-21 text-black font-bold text-[32px]">Overview</h1>
                <div className="flex gap-6  h-39 ">
                    {
                        over.map((ele,index)=>{
                            let {bal,rup}=ele
                            return<Fragment key={index}>
                                <div className="h-30 w-89 rounded-[15px] bg-white p-7">
                                    <div className="bg-white h-[34px]">{bal}</div>
                                <div className="font-bold text-4xl">{rup}</div>
                                </div>
                            </Fragment>                        
                        })
                    }
                </div>
                <main className=" flex gap-6 h-[780px] ">
                    <aside className="h-[780px] flex flex-col gap-y-6 ">
                        <div className="h-[420px] rounded-[15px] p-10 bg-white w-[640px]">
                            <div className='flex w-[500px] h-[220px]'>
                                           {day.map((age,index)=>{
                                               let {mon,year}=age
                                               return<Fragment key={index}>
                                                       <div>
                                                           <div className=' w-40 h-20 text-[30px] p-1 font-semibold text-gray-800'>{mon}</div>
                                                       <div className='border w-20 h-10 p-1 rounded-xl font-bold text-gray-800'>{year}</div>
                                                       </div>
                                               </Fragment>
                                           })}
                           
                                       </div>
                        </div>
                        
                    </aside>
                    <aside className="h-[780px] flex flex-col gap-y-6">
                        <div className="h-[410px] p-8 rounded-[15px] bg-white w-[454px]">
                             <header className='flex flex-col gap-5'>
                        {
                            re.map((ele,index)=>{
                                let {na,n}=ele
                                return <Fragment key={index}>
                                    <main className='flex border h-17 rounded-xl p-2 bg-amber-50 w-90'>
                                        <div>{na}</div> 
                                    <div className='flex  w-80  justify-end'>
                                        <div>{n}</div>
                                    <div>/100</div>
                                    </div>
                                    </main>
                                </Fragment>
                            })
                        }
                    </header></div>
                        
                    </aside>
                </main>
            </aside>
        </section>
    </>
}
export default Finance