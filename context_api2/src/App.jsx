import { useContext } from "react"
import Demo from "./component/Demo"
import Test from "./component/Test"
import { mycontext } from "./context/GlobalContext"

let App=()=>{
  let {Sub,setSub}=useContext(mycontext)
  return <>
    <h1>from app {Sub}</h1>
    <button onClick={()=>{setSub(10000)}}>Reset</button>
    <Demo></Demo>
    <Test></Test>
  </>
}
export default App