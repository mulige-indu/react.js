import { createContext,useState } from "react"

export let mycontext=createContext(); //!it will return the object

const GlobalContext =(props)=>{
    let [Mul,setMul]=useState(1);
    return(
        <mycontext.Provider value={{Mul,setMul}}>
            {props.children}
        </mycontext.Provider>
    )

}
export default GlobalContext