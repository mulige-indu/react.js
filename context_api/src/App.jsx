import { useContext } from "react"
import Demo from "./component/Demo"
import Test from "./component/Test"
import { mycontext } from "./context/GlobalContext"

let App=()=>{
  let {count,setCount}=useContext(mycontext)
  return <>
    <h1>from app {count}</h1>
    <button onClick={()=>{setCount(0)}}>Reset</button>
    <Demo></Demo>
    <Test></Test>
  </>
}
export default App