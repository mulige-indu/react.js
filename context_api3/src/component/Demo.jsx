import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"


let Demo=()=>{
    let {Mul,setMul}=useContext(mycontext)
    return(
        <div>
             <h1>from demo {Mul}</h1>
             <button onClick={()=>{setMul(Mul*10)}}>Mul 10 with number</button>
        </div>
    )
}
export default Demo