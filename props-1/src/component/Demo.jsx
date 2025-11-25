import { Fragment } from "react";

let Demo=(props)=>{
    console.log(props.data);
    return <>
        <h1>Demo Comp0nent</h1>
        {
            props.data.map((product,index)=>{
                let {pid,pname,price}=product
                return <Fragment key={index}>
                    <h1>{pid}</h1>
                    <h1>{pname}</h1>
                    <h1>{price}</h1>
                    <hr />
                </Fragment>
            })
        }
        {
            props.jdata.map((User,index)=>{
                let {id,first_name,last_name,email,gender}=User
                return <Fragment key={index}>
                    <h1>{id}=={first_name}=={last_name}=={email}=={gender}</h1>
                </Fragment>
            })
        }
    </>
}
export default Demo