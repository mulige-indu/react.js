import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"


let Demo=()=>{
    let {Div,setDiv}=useContext(mycontext)
    return(
        <div>
             <h1>from demo {Div}</h1>
             <button onClick={()=>{setDiv(Div/10)}}>Div 10 with number</button>
        </div>
    )
}
export default Demo