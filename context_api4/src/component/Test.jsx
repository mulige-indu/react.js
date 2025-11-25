import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"

let Test=()=>{
    let {Div,setDiv}=useContext(mycontext)
        return<>
            <h1>from test {Div}</h1>
            <button onClick={()=>{setDiv(Div-1)}}>Div 20 with number</button>
        </>
}
export default Test