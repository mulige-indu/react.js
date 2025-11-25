import { useState } from "react";
let Counter=()=>{
    let [state,setState]=useState(10)
    let [username,setUserName]=useState("indu")
    let [islogged,setIsLogged]=useState(true)
    console.log(state);
    console.log(setState);
    
    let Increment=()=>{
        setState(state+1)
    }
    let Decrement=()=>{
        setState(state-1)
    }
    let Reset=()=>{
        setState(0)
    }
    let displayNickname=()=>{
        setUserName("sachin")
    }
    return <>
    <h1>Counter</h1>
    <h2>{state}</h2>
    <h1>{username}</h1>
    <h2>{islogged?"user is logged In":"Please Login 😊"}</h2>
    <button onClick={Increment}>Increment</button>
    <button onClick={Decrement}>Decrement</button>
    <button onClick={Reset}>Reset</button>
    <button onClick={displayNickname}>displayNickname</button>

    </>
}

export default Counter