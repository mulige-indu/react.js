import { useState } from "react"


let Ass3=()=>{

    let [name,setName]=useState()
    let [role,setRole]=useState()
    let[email,setEmail]=useState()
    let[password,setPassword]=useState()

    let handleSubmit=(e)=>{
        e.preventDefault();
        console.log({name,role,email,password});
        setName("")
        setRole("")
        setEmail("")
        setPassword("")
    }
    return <>
        <section className="bg-pink-600 w-[35%] h-[630px] rounded-[5px] mx-auto p-[20px] mt-[20px]">
            <form action="" className="border-1 w-[90%] h-[560px] mx-auto p-[10px] bg-[white] rounded-[10px]">

                <h1 className="font-bold h-[10px] text-[25px] text-center">signup From</h1>
        <div className="flex justify-between items-center mt-[40px] ">
    
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center font-bold">1</div>
        <span className="text-sm mt-2">User</span>
      </div>
      <div className="flex-1 border-t-2 border-black mx-2"></div>


      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full border-2 border-black text-black flex items-center justify-center font-bold">2</div>
        <span className="text-sm mt-2">Privacy</span>
      </div>

      <div className="flex-1 border-t-2 border-black mx-2"></div>

      
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full border-2 border-black text-black flex items-center justify-center font-bold">3</div>
        <span className="text-sm mt-2">Done</span>
      </div>
    </div>
                    <h1 className="font-bold text-[20px] mt-[10px]">User Form:</h1>
                    <div className="flex flex-col mt-[10px]" >
                        <label htmlFor="name" className="font-bold">name*</label>
                        <input type="text" placeholder="name" onChange={(e)=>{setName(e.target.value)}} id="name" className="font-bold border-3 mt-[4px] focus:bg-yellow-300 focus:outline-none" value={name}/>
                    </div>
                
                    <div className="flex flex-col mt-[20px]" >
                        <label htmlFor="role" className="font-bold">role*</label>
                        <input type="text"  onChange={(e)=>{setRole(e.target.value)}}   placeholder="eg.software developer" id="role" className="font-bold border-3 mt-[4px] focus:bg-yellow-300 focus:outline-none" value={role}/>
                    </div>
                    <div className="flex flex-col mt-[20px]" >
                        <label htmlFor="email" className="font-bold">email*</label>
                        <input type="email"  onChange={(e)=>{setEmail(e.target.value)}}   placeholder="email@example.com" id="email" className="font-bold border-3 mt-[4px] focus:bg-yellow-300 focus:outline-none" value={email}/>
                    </div>

                    <div className="flex flex-col mt-[30px]" >
                        <label htmlFor="pass" className="font-bold">password*</label>
                        <input type="password" onChange={(e)=>{setPassword(e.target.value)}} placeholder="password" id="pass" className="font-bold border-3 mt-[4px] focus:bg-yellow-300 focus:outline-none" required value={password}/>
                        *requied field
                    </div>

                    <div className="">
                        <button className="bg-pink-600 w-[100px] ml-[100px] mt-[15px] h-[35px] rounded-[5px]" onClick={handleSubmit}>Next</button>
                    </div>

            </form>
        </section>
    </>
}
export default Ass3