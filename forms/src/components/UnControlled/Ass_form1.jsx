import { useRef } from "react"


let Ass_from1=()=>{
        let firstnamer=useRef();
        let lastnamer=useRef();
        let streetliner=useRef();
        let streetline2r=useRef();
        let cityr=useRef();
        let stater=useRef();

let handleSubmit=(e)=>{
    e.preventDefault();
    let f=firstnamer.current.value
        let l=lastnamer.current.value
        let sl=streetliner.current.value
        let sl2=streetline2r.current.value
        let c=cityr.current.value
        let s=stater.current.value
         console.log({f,l,sl,sl2,c,s});
        firstnamer.current.value=""
        lastnamer.current.value=""
        streetliner.current.value=""
        streetline2r.current.value=""
        cityr.current.value=""
        stater.current.value=""
   
}

    return <>
        <section className="w-[50%] border-1 bg-blue-100  mx-auto p-[10px] rounded-[5px]">
            <form action="" className="border-none w-[100%]">
                <h1 className="font-bold">Name</h1>
                <div className="flex flex-col w-[100%]">
                    <label htmlFor="Firstname">first Name</label>
                    <input type="text"   ref={firstnamer} id="Firstname" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]" />
                </div>
                <div className="flex flex-col ml-[300px] w-[100%] mt-[-50px]">
                    <label htmlFor="Lastname">Last Name</label>
                    <input type="text"  ref={lastnamer} id="Lastname" className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]" />
                </div>
                <h1 className="font-bold mt-[2px]">Address</h1>
                <div className="flex flex-col  w-[100%] ">
                    <label htmlFor="streeline">Street line</label>
                    <input type="text" id="streeline" ref={streetliner}  className="border-1 bg-[white] outline-none w-[90%] rounded-[8px]"/>
                </div>
                <div className="flex flex-col  w-[100%] ">
                    <label htmlFor="streeline2">Street line2</label>
                    <input type="text" id="streeline2" ref={streetline2r}  className="border-1 bg-[white] outline-none w-[90%] rounded-[8px]"/>
                </div>
                <div className="flex flex-col w-[100%]">
                    <label htmlFor="city">city</label>
                    <input type="text"  id="city" ref={cityr} className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]" />
                </div>
                <div className="flex flex-col w-[100%] ml-[300px] mt-[-50px]">
                    <label htmlFor="state">State/province</label>
                    <input type="text"  id="state" ref={stater}  className="border-1 bg-[white] outline-none w-[40%] rounded-[8px]"/>
                </div>
                    <div className="bg-[black] text-white mt-[8px] rounded-[10px] w-[50%] p-[1px] ml-[150px]">
                    <button onClick={handleSubmit} className="w-full ">submit</button>
                </div>
            </form>
        </section>
    </>
}
export default Ass_from1