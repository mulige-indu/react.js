import { createContext,useState } from "react"

export let mycontext=createContext(); //!it will return the object

const GlobalContext =(props)=>{
    let [Sub,setSub]=useState(10000);
    return(
        <mycontext.Provider value={{Sub,setSub}}>
            {props.children}
        </mycontext.Provider>
    )

}
export default GlobalContext