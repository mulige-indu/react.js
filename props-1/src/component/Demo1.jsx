import { Fragment } from "react";

let Demo1=(props)=>{
    console.log(props.data1);
    return <>
        <h1>Demo Comp0nent</h1>
        {
            props.data1.map((student,index)=>{
                let {sname,sid}=student
                return <Fragment key={index}>
                    <h1>{sname}</h1>
                    <h1>{sid}</h1>
                    <hr />
                </Fragment>
            })
        }
        {
            props.jdata1.map((User1,index)=>{
                let {name,first_name,last_name,email,gender}=User1
                return <Fragment key={index}>
                    <h1>{name}=={first_name}=={last_name}=={email}=={gender}</h1>
                </Fragment>
            })
        }
    </>
}
export default Demo1