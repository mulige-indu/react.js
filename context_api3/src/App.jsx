import { useContext } from "react"
import Demo from "./component/Demo"
import Test from "./component/Test"
import { mycontext } from "./context/GlobalContext"

let App=()=>{
  let {Mul,setMul}=useContext(mycontext)
  return <>
    <h1>from app {Mul}</h1>
    <button onClick={()=>{setMul(1)}}>Reset</button>
    <Demo></Demo>
    <Test></Test>
  </>
}
export default App