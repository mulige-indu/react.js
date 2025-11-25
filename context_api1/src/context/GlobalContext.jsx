import { createContext,useState } from "react"

export let mycontext=createContext(); //!it will return the object

const GlobalContext =(props)=>{
    let [Add,setAdd]=useState(0);
    return(
        <mycontext.Provider value={{Add,setAdd}}>
            {props.children}
        </mycontext.Provider>
    )

}
export default GlobalContext