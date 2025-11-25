import { useContext } from "react"
import Demo from "./component/Demo"
import Test from "./component/Test"
import { mycontext } from "./context/GlobalContext"

let App=()=>{
  let {Add,setAdd}=useContext(mycontext)
  return <>
    <h1>from app {Add}</h1>
    <button onClick={()=>{setAdd(0)}}>Reset</button>
    <Demo></Demo>
    <Test></Test>
  </>
}
export default App