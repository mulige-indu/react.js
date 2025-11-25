import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"

let Test=()=>{
    let {Mul,setMul}=useContext(mycontext)
        return<>
            <h1>from test {Mul}</h1>
            <button onClick={()=>{setMul(Mul*20)}}>Mul 20 with number</button>
        </>
}
export default Test