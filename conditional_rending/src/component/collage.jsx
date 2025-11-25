import { useState } from "react"

let Collage=()=>{
    // let marks=Number(prompt("enter your marks"))
    let [pass, setpass]=useState(200>500);
    let fail=()=>{
        setpass("you have to write exam again")
    }
    let con=()=>{
        setpass("congs you passed exam")
    }
    return<>
        {
            pass && <h1>{pass}</h1>
        }
        <button className={`${pass ? "bg-green-300" : "bg-blue-300"} px-3 rounded-[4px]`}
         onClick={pass? con:fail}>check result</button>
    </>
}
export default Collage