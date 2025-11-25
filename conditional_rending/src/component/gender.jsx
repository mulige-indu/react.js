import { useState } from "react"

let Gender=()=>{
    let [genderMessage, setIsgenderMessge]=useState();
    let handlegenderMessage=()=>{
        setIsgenderMessge("male and female")
    }
    let cleargender=()=>{
        setIsgenderMessge("")
    }
    return<>
        <h1>Gender task</h1>
        {
            genderMessage && <h1>{genderMessage}</h1>
        }
        <button className={`${!genderMessage ? "bg-green-300" : "bg-red-300"} px-3 rounded-[4px]`}
         onClick={genderMessage? cleargender:handlegenderMessage}>{genderMessage?"clear gender" :"show gender"}</button>
    </>
}
export default Gender