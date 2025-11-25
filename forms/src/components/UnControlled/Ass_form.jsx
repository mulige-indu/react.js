import { useRef } from "react";
import { MdOutlineEmail } from "react-icons/md";
let Ass_form=()=>{
    let fnameref=useRef();
    let lnameref=useRef();
    let emailref=useRef();
    let passwordref=useRef();
    let contactref=useRef();
    let Addressref=useRef();

    let handleSubmit=(e)=>{
        e.preventDefault();
        let fvalue=fnameref.current.value
        let lvalue=lnameref.current.value
        let em=emailref.current.value
        let pvalue=passwordref.current.value
        let cvalue=contactref.current.value
        let avalue=Addressref.current.value
        console.log({fvalue,lvalue,em,pvalue,cvalue,avalue});
        fnameref.current.value=""
        lnameref.current.value=""
        emailref.current.value=""
        passwordref.current.value=""
        contactref.current.value=""
        Addressref.current.value=""
        
    }
    return <>
    
    <form action="" className="bg-[#000] w-[50%] h-[600px] rounded-[20px] text-white mx-auto" >   
    <h1 className="text-white font-bold text-center">FORM USING REACT</h1>
    <div className="flex flex-col mt-[30px]  w-[40%] ml-[20px]" >
        <label htmlFor="fname" className="text-white">FirstName </label>
        <input type="text" className="border-1 border-[white] outline-none  rounded-[40px] w-[250px] h-[40px]" id="fname" ref={fnameref}/>
    </div>

    <div className="flex flex-col  w-[40%] ml-[320px] mt-[-65px]">
        <label htmlFor="lname" className="text-white">LastName </label>
        <input type="text"   className="border-1 border-[white] outline-none  rounded-[40px] w-[250] h-[40px]" id="lname" ref={lnameref} />
    </div>

    <div className="flex flex-col  w-[86%] ml-[20px] mt-[10px]">
        <label htmlFor="email1" className="text-white">Email </label>
       <input  type="email" className="border-1 border-[white] outline-none  rounded-[40px] w-[250] h-[40px]" id="email1" ref={emailref}/>
    </div>

    <div className="flex flex-col w-[40%] ml-[20px] mt-[10px]">
        <label htmlFor="pass" className="text-white">Password</label>
       <input  type="password" className="border-1 border-[white] outline-none  rounded-[40px] w-[250] h-[40px]" id="pass" ref={passwordref} />
    </div>

    <div className="flex flex-col w-[40%] ml-[320px] mt-[-65px]">
        <label htmlFor="con" className="text-white">Contact</label>
       <input  type="tel" className="border-1 border-[white] outline-none  rounded-[40px] w-[250] h-[40px]" id="con" ref={contactref} />
    </div>

    <div className="flex flex-col  w-[60%] ml-[20px] mt-[20px] ">
        <label htmlFor="ad" className="text-white">Address</label>
        <textarea name="" id="ad" cols="20" rows="5" className="border-1 border-[white] outline-none" ref={Addressref}></textarea>
    </div>
    <button onClick={handleSubmit}
    className="border-1 bg-pink-800 rounded-[40px] w-[100px] h-[40px] ml-[250px] mt-[20px]">submit</button>
    </form>

    </>
}
export default Ass_form