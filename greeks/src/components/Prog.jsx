import { Fragment } from 'react'
import { FaArrowRightLong } from "react-icons/fa6";

const Prog = () => {
    let prog=["Python","Java","C++","C","R","PHP","Swift","Golang"];
    return<>
         <div className="flex  w-[100%] px-[240px] py-[20px] justify-between">
                        <p className="font-semibold text-2xl">Programming Languages</p>
                        <button className="border rounded-[15px] w-[70px] h[30px] hover:border-green-700 hover:text-green-700">view All</button>
                    </div>
                <section className=" h-[270px]  flex  justify-center item-center">
                    
                        <div className="flex item-center flex-wrap h-[100px] w-[1300px] justify-center gap-7 ">
                            {
                                prog.map((ele,index)=>{
                                    return <Fragment key={index}>
                                        <div className=" h-[100px] w-[240px] rounded-[10px] p-3 font-semibold text-[20px] bg-[#D5A05A] text-white ">
                                            <span>{ele}</span>
                                            <div className="flex  justify-end item-end "><FaArrowRightLong /></div>
                                        </div>
                                    </Fragment>
                                })
                            }
                        </div>
                        <div>
                    </div>
                </section>
    </>
}

export default Prog