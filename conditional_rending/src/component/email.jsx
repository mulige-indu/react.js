import { useState } from "react"

let Email=()=>{
    let [emailMessage, setemailMessge]=useState();
    let handleemail=()=>{
        setemailMessge("indu@gmail")
    }
    let clearemail=()=>{
        setemailMessge("")
    }
    return<>
        <h1>email</h1>
        {
            emailMessage && <h1>{emailMessage}</h1>
        }
        <button className={`${!emailMessage ? "bg-green-300" : "bg-red-300"} px-3 rounded-[4px]`}
         onClick={emailMessage? clearemail:handleemail}>{emailMessage?"clear email" :"show email"}</button>
    </>
}
export default Email