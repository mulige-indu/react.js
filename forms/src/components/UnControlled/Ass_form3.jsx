import { use, useRef, } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
// import person from "../assets/person.jpg"
let Ass_from3=()=>{

   let nameRef=useRef();
   let emailRef=useRef();
   let passwordRef=useRef();
   let dateRef=useRef();
   let timeRef=useRef();
   let dobRef=useRef();
   let checkRef=useRef();
   let radioRef=useRef();
   let addressRef=useRef();
   let rangeRef=useRef();
   let submitRef=useRef();

    let handlesubmit=(e)=>{
         let name=nameRef.current.value
   let email=emailRef.current.value
   let password=passwordRef.current.value
   let date=dateRef.current.value
   let time=timeRef.current.value
   let dob=dobRef.current.value
   let check=checkRef.current.value
   let radio=radioRef.current.value
   let address=addressRef.current.value
   let range=rangeRef.current.value
   let submit=submitRef.current.value
        e.preventDefault();
        
    }


    return <>
        <section className="border-1 w-[50%] h-[1000px] p-[20px] mx-auto mt-[20px] flex justify-center bg-gray-400">
           <form action="" className="p-2">
                <label htmlFor="">search</label><br />
                <input type="search" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">name</label><br />
                <input type="text" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">email</label><br />
                <input type="email" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">password</label><br />
                <input type="password" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">date</label>
                <input type="date" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/>
                <label htmlFor="">time</label>
                <input type="datetime-local" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">radio</label>
                <input type="radio" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/>
                <label htmlFor="">check</label>
                <input type="checkbox" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/>
                <label htmlFor="">range</label>
                <input type="range" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br />
                <label htmlFor="">button</label><br />
                <input type="button" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">color</label><br />
                <input type="color" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <input type="week" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">number</label><br />
                <input type="number" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">month</label><br />
                <input type="month" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">image</label><br />
                <input type="image" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <label htmlFor="">address</label><br />
                <textarea name="" id=""className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"></textarea>
                <input type="file" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/><br /><br />
                <input type="reset" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/>
                <input type="submit" name="" id="name" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/>
           </form>
        </section>
    </>
}
export default Ass_from3