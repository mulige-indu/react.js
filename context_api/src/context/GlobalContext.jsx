import { createContext,useState } from "react"

export let mycontext=createContext(); //!it will return the object

const GlobalContext =(props)=>{
    let [count,setCount]=useState(0);
    let [userName,setUserName]=useState("indu")
    return(
        <mycontext.Provider value={{count,setCount,userName,setUserName}}>
            {props.children}
        </mycontext.Provider>
    )

}
export default GlobalContext