import ComponentC from "./ComponentC"

let ComponentB=(props)=>{
    return <>
        <ComponentC ename={props.ename} arr={props.arr} obj={props.obj} arr1={props.arr1} obj1={props.obj1}></ComponentC>
    </>
}
export default ComponentB