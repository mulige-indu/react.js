import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"

let Test=()=>{
    let {Add,setAdd}=useContext(mycontext)
        return<>
            <h1>from test {Add}</h1>
            <button onClick={()=>{setAdd(Add+20)}}>Add 20 to the number</button>
        </>
}
export default Test