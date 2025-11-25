import { useContext } from "react"
import RollUp from "./RollUp"
import Task from "./Task"
import Theme, { mycontext } from "./theme"
let App=()=>{
  let {theme,handletheme}=useContext(mycontext)
  return<>
    <Task></Task>
    {/* <section className={`h-[100vh] w-[100%] duration-700 ${theme=="light"?"bg-white text-black":"bg-black text-white"}`}>
      <button onClick={handletheme}>theme </button>
    </section> */}
    {/* <RollUp></RollUp> */}
  </>
}
export default App