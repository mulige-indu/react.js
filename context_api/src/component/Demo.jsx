import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"


let Demo=()=>{
    let {count,setCount}=useContext(mycontext)
    return(
        <div>
             <h1>from demo{count}</h1>
             <button onClick={()=>{setCount(count+1)}}>Increament</button>
        </div>
    )
}
export default Demo