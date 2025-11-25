import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"


let Demo=()=>{
    let {Sub,setSub}=useContext(mycontext)
    return(
        <div>
             <h1>from demo {Sub}</h1>
             <button onClick={()=>{setSub(Sub-10)}}>Sub 10 with number</button>
        </div>
    )
}
export default Demo