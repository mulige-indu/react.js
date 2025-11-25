import { useState } from "react"

let Short_circuit=()=>{
    let [isLogged,setIsLogged]=useState(false)
    let handlelogin=()=>{
        setIsLogged(!isLogged)
    }
    return<>
        <h1>Welcome to our App</h1>
        {
            isLogged && <h1>hi user, you are logged in</h1>
        }
        {
            !isLogged && <h1>to continue please login</h1>
        }
        <button onClick={handlelogin}>{isLogged?"Logout":"Login"}</button>
    </>
}
export default Short_circuit