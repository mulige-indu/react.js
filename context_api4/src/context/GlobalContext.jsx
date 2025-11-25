import { createContext,useState } from "react"

export let mycontext=createContext(); //!it will return the object

const GlobalContext =(props)=>{
    let [Div,setDiv]=useState(10000);
    return(
        <mycontext.Provider value={{Div,setDiv}}>
            {props.children}
        </mycontext.Provider>
    )

}
export default GlobalContext