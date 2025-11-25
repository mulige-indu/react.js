import  {useReducer } from 'react'

let reducer=(state,action)=>{
    console.log(action);
    switch(action.type){
        case "INCREMENT" : return {count:state.count+1}
        case "DECREMENT" : return {count:state.count-1}
        case "RESET" : return {count:0}

    }
}

let obj={count:10}
const Counter = () => {
    let [state,dispatch]=useReducer(reducer,obj)
  return <>
    <h1>count:{state.count}</h1>
    <button onClick={()=>{dispatch({type:"INCREMENT"})}}>Increment</button>
    <button onClick={()=>{dispatch({type:"DECREMENT"})}}>Decrement</button>
    <button onClick={()=>{dispatch({type:"RESET"})}}>Reset</button>
  </>
}

export default Counter