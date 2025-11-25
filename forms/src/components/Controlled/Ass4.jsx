import { useState } from "react"


let Ass4=()=>{
        let [firstname,setfirstname]=useState()
        let [lastname,setlastname]=useState()
        let [streetline,setstreetline]=useState()
        let [streetline2,setstreetline2]=useState()
        let[city,setcity]=useState()
        let[state,setstate]=useState()

let handleSubmit=(e)=>{
    e.preventDefault();
    console.log({firstname,lastname,streetline,streetline2,city,state});
    setfirstname("")
    setlastname("")
    setstreetline("")
    setstreetline2("")
    setcity("")
    setstate("")
}

    return <>
        <section className="w-[50%] border-1 bg-blue-100  mx-auto p-[10px] rounded-[5px]">
            <form action="" className="border-none w-[100%]">
                <h1 className="font-bold">Name</h1>
                <div className="flex flex-col w-[100%]">
                    <label htmlFor="Firstname">first Name</label>
                    <input type="text"   onChange={(e)=>{setfirstname(e.target.value)}} id="Firstname" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"  value={firstname}/>
                </div>
                <div className="flex flex-col ml-[300px] w-[100%] mt-[-50px]">
                    <label htmlFor="Lastname">Last Name</label>
                    <input type="text"  onChange={(e)=>{setlastname(e.target.value)}} id="Lastname" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]" value={lastname}/>
                </div>
                <h1 className="font-bold mt-[2px]">Address</h1>
                <div className="flex flex-col  w-[100%] ">
                    <label htmlFor="streeline">Street line</label>
                    <input type="text" id="streeline" onChange={(e)=>{setstreetline(e.target.value)}}  className="border-1 bg-[white] outline-none w-[90%] rounded-[8px]" value={streetline}/>
                </div>
                <div className="flex flex-col  w-[100%] ">
                    <label htmlFor="streeline2">Street line2</label>
                    <input type="text" id="streeline2" onChange={(e)=>{setstreetline(e.target.value)}}  className="border-1 bg-[white] outline-none w-[90%] rounded-[8px]" value={streetline2}/>
                </div>
                <div className="flex flex-col w-[100%]">
                    <label htmlFor="city">city</label>
                    <input type="text"  id="city" onChange={(e)=>{setcity(e.target.value)}}  className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]" value={city}/>
                </div>
                <div className="flex flex-col w-[100%] ml-[300px] mt-[-50px]">
                    <label htmlFor="state">State/province</label>
                    <input type="text"  id="state" onChange={(e)=>{setstate(e.target.value)}}  className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]" value={state}/>
                </div>
                    <div className="bg-[black] text-white mt-[8px] rounded-[10px] w-[50%] p-[1px] ml-[150px]">
                    <button onClick={handleSubmit} className="w-full ">submit</button>
                </div>
            </form>
        </section>
    </>
}
export default Ass4