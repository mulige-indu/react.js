import { useEffect } from "react";
import { useState } from "react"

const DigitalWatch = () => {
    let [time,setTime] =useState(new Date());
    useEffect(()=>{
        let timerid=setInterval(()=>{
            setTime(new Date());
        },1000);
        //! cleanup function
        return ()=>{
            clearInterval(timerid);
        }
    },[]);
    let displayTime=(time)=>{
        let hours=`${time.getHours()}`.padStart(2,0);
        let minutes=`${time.getMinutes()}`.padStart(2,0);
        let seconds=`${time.getSeconds()}`.padStart(2,0);
        return `${hours}:${minutes}:${seconds}`
    }
  return <>
    <section className="flex h-160 justify-center items-center">
        <h1 className="border-6  h-25 bg-black text-white border-gray-500 rounded-2xl w-70 font-bold text-6xl p-3">{displayTime(time)}</h1>
    </section>
  </>
}

export default DigitalWatch