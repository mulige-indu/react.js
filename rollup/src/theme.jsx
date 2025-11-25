import { createContext } from "react"
import { useState } from "react"
export let mycontext=createContext();

let ThemeContext=(props)=>{
    let [theme,setTheme]=useState("light");
    let handletheme=()=>{
        setTheme(theme=="light"?"dark":"light")
    }
    return <mycontext.Provider value={{theme,handletheme}}>
        {props.children}
    </mycontext.Provider>
}
export default ThemeContext