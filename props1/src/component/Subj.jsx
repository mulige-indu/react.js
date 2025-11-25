import { Fragment } from "react"

let Subj=(props)=>{
    let {subname,sub}=props
    return <>
        <h1>{subname}</h1>
        {
        sub.map((ele,index)=>{
            return <Fragment key={index}>
                <h1>{ele}</h1>
            </Fragment>
        })
    }
    </>
}
export default Subj
