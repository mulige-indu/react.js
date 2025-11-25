import { useRef } from "react"


let Ass_form2=()=>{
    let firstnamer=useRef();
    let lastnamer=useRef();
    let addressliner=useRef();
    let countryr=useRef();
    let cardnamer=useRef();
    let cardnumberr=useRef();
    let expiryr=useRef();
    let cvvr=useRef();

    let handlesubmit=(e)=>{
        e.preventDefault();

        let firstname=firstnamer.current.value
    let lastname=lastnamer.current.value
    let addressline=addressliner.current.value
    let country=countryr.current.value
    let cardname=cardnamer.current.value
    let cardnumber=cardnumberr.current.value
    let expiry=namer.expiryr.value
    let cvv=cvvr.current.value
        console.log({firstname,lastname,addressline,country,cardname,cardnumber,expiry,cvv});

    }
    return <>
        <section className="border-1 w-[45%] h-[500px] mx-auto bg-[white] p-[20px] mt-[20px]">
            <h1 className="font-bold text-center text-[25px]">checkout</h1>
            <h1 className="text-center font-semibold text-[20px]">Shipping address</h1>
            <form action="" className="border-none " >
                <div className="flex flex-col w-[42%] ">
                <label htmlFor="firstname">First name*</label>
                <input type="text" id="firstname" ref={firstnamer} className=" border-b-1 outline-none mt-[-10px]  " />
                </div>

                <div className="flex flex-col w-[43%] ml-[300px] mt-[-40px] ">
                <label htmlFor="lastname">Last name*</label>
                <input type="text" id="lastname" ref={lastnamer}   className=" border-b-1 outline-none mt-[-10px] "  />
                </div>

                <div className="flex flex-col mt-[15px] ">
                <label htmlFor="address">Address line*</label>
                <input type="text" id="address" ref={addressliner}  className=" border-b-1 outline-none mt-[-10px]  "  />
                </div>

                <div className="flex flex-col mt-[30px] ">
                <label htmlFor="country" className="text-center mt-[-10px]">Country</label>
                <select name="" id="country" ref={countryr}    className="border-b-1 outline-none" >Country
                <option value="" hidden>select here....</option>
                <option value="India">India</option>
                <option value="france">france</option>
                <option value="uk">uk</option>
                <option value="usa">usa</option>
                </select>
                
                </div>

                <h1 className="text-center font-semibold text-[20px] mt-[5px]" >Paymet method</h1>
                <div className="flex flex-col w-[42%] ">
                <label htmlFor="cardname">Name on card*</label>
                <input type="text" id="cardname" ref={cardnamer}    className=" border-b-1 outline-none mt-[-10px] "  />
                </div>

                <div className="flex flex-col w-[43%] ml-[300px] mt-[-40px] ">
                <label htmlFor="cardno">Card number*</label>
                <input type="text" id="cardno" ref={cardnumberr}    className=" border-b-1 outline-none mt-[-10px] " />
                </div>

                <div className="flex flex-col w-[42%] mt-[20px]" >
                <label htmlFor="expiry">Expity date*</label>
                <input type="text" id="expiry" ref={expiryr} className=" border-b-1 outline-none mt-[-10px] " />
                </div>

                <div className="flex flex-col w-[43%] ml-[300px] mt-[-40px] ">
                <label htmlFor="CVV">CVV*</label>
                <input type="text" id="CVV" ref={cvvr} className=" border-b-1 outline-none mt-[-10px] "  />
                <h1 className="text-[10px]">Last three digits on signature </h1>
                </div>
                <div className="mt-[10px]">
                    <input type="radio" id="radio" className="mt-[1px]" />
                    <label htmlFor="radio" className="ml-[5px]" >Pay by card</label>
                </div>
                <div className="ml-[120px] mt-[-24px]">
                    <input type="radio" id="radio1" className="mt-[1px]" />
                    <label htmlFor="radio1" className="ml-[5px]" >Pay by Transfer</label>
                </div>
                
                <div className="mt-[5px]">
                <input type="checkbox" id="save" className="mt-[10px]"/>
                    <label htmlFor="save" className="ml-[10px]">save the information for later</label>
                    
                </div>
                <div className="bg-[blue] text-white mt-[5px] rounded-[5px]">
                    <button className="w-full " onClick={handlesubmit}>PURCHASE</button>
                </div>
            </form>
        </section>
    </>
}
export default Ass_form2