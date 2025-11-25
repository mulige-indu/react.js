import { useContext } from "react"
import { mycontext } from "../context/GlobalContext"

let Test=()=>{
    let {count,setCount,userName,setUserName}=useContext(mycontext)
        return<>
            <h1>from test {count}</h1>
            <h1>userName: {userName}</h1>
            <button onDoubleClick={()=>{setUserName("indhra")}}>DisplayNickname</button>
            <button onClick={()=>{setCount(count-1)}}>decreament</button>
        </>
}
export default Test