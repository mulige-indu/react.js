import { useState } from "react"

let Pancard=()=>{
    let [ispancard,setpancard]=useState()
    let  eligible=()=>{
        setpancard("you are eligible. so, you can apply for pancard")
    }
    let apply=()=>{
        setpancard("successfully applied")
    }
    return<>
        {
        ispancard && <h1>{ispancard}</h1>
        }
        <button onClick={ispancard?apply:eligible}>{ispancard?"apply":"eligible"}</button>
    </>
}
export default Pancard