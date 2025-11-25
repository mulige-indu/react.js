import { useState } from "react"

let Alert=()=>{
    let [alertMessage, setIsAlertMessge]=useState();
    let handleAlertMessage=()=>{
        setIsAlertMessge("something went worng !!")
    }
    let clearAlert=()=>{
        setIsAlertMessge("")
    }
    return<>
        <h1>Alert task</h1>
        {
            alertMessage && <h1>{alertMessage}</h1>
        }
        <button className={`${!alertMessage ? "bg-green-300" : "bg-red-300"} px-3 rounded-[4px]`}
         onClick={alertMessage? clearAlert:handleAlertMessage}>{alertMessage?"clear alert" :"show alert"}</button>
    </>
}
export default Alert