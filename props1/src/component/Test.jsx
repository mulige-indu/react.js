// let Test=(props)=>{
//     return <>
//         <h1>{props.ename}</h1>
//         <h1>{props.salary || 20000}</h1>
//     </>
// }
// export default Test

let Test=(props)=>{
    let {ename="indu",salary=20000}=props
    return <>
        <h1>{ename}</h1>
        <h1>{salary}</h1>
    </>
}
export default Test