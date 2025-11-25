import ComponentB from "./ComponentB"

let ComponentA=()=>{
    let arr=[1,2,3,4,5]
    let arr1=[4235,653,768,893]
    let obj=
        {
        name:"sachin",
        id:1
    }
    let obj1=
        {
        movie:"Don",
        date:12
    }
    return <>
        <ComponentB ename="indu" arr={arr} obj={obj} arr1={arr1} obj1={obj1}></ComponentB>
    </>
}
export default ComponentA