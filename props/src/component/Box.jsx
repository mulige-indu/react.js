import { Fragment } from "react"

let Box=(props)=>{
    // console.log(props);
    // console.log(props.skills);
    let {ename,age,ismarried,skills,empdata:{ename:username,eid,salary,designation,skills:technology}}=props
    return <>
    {/* <h1>Box Component</h1> */}
    {/* <h3>{props.ename}</h3>
    <h3>{props.age}</h3>
    <h3>{props.ismarried?"you can go to paris":"come to react class"}</h3> */}
    <h3>{ename}</h3>
    <h3>{age}</h3>
    <h3>{ismarried?"you can go to paris":"come to react class"}</h3>
    {
        skills.map((ele,index)=>{
            return <Fragment key={index}>
                <h1>{ele}</h1>
            </Fragment>
        })
    }
    <h1>{username}</h1>
    <h1>{eid}</h1>
    </>
}

export default Box
