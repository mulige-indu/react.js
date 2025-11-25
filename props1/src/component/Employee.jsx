import { Fragment } from "react";

let Employee=(props)=>{
    console.log(props);
    
    return <>
    {
        props.data.map((employee,index)=>{
            let {ename="baby",eid=10,salary=135446}=employee
            return<Fragment key={index}>
                <h1>{ename}</h1>
                <h1>{eid}</h1>
                <h1>{salary}</h1>
                <hr />
            </Fragment>
        })
    }
    </>
}
export default Employee