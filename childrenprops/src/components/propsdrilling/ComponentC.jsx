import ComponentD from "./Componentd"

let ComponentC=(props)=>{
    return <>
        <ComponentD ename={props.ename} arr={props.arr} obj={props.obj} arr1={props.arr1} obj1={props.obj1}> </ComponentD>
    </>
}
export default ComponentC