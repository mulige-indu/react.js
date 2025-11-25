import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"


let Demo=()=>{
    let {Add,setAdd}=useContext(mycontext)
    return(
        <div>
             <h1>from demo {Add}</h1>
             <button onClick={()=>{setAdd(Add+10)}}>Add 10 to the number</button>
        </div>
    )
}
export default Demo