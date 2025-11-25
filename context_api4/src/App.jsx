import { useContext } from "react"
import Demo from "./component/Demo"
import Test from "./component/Test"
import { mycontext } from "./context/GlobalContext"

let App=()=>{
  let {Div,setDiv}=useContext(mycontext)
  return <>
    <h1>from app {Div}</h1>
    <button onClick={()=>{setDiv(10000)}}>Reset</button>
    <Demo></Demo>
    <Test></Test>
  </>
}
export default App