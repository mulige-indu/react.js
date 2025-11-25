import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"

let Test=()=>{
    let {Sub,setSub}=useContext(mycontext)
        return<>
            <h1>from test {Sub}</h1>
            <button onClick={()=>{setSub(Sub-20)}}>Sub 20 with number</button>
        </>
}
export default Test