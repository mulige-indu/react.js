import { Fragment } from "react";

let Product=(props)=>{
    console.log(props);
    
    return<>
    {
        props.data.map((Product,index)=>{
            let {pid=100,pname="Anonymous Product",price=10000}=Product
            return <Fragment key={index}>
                <h1>Pid:{pid}</h1>
                <h1>Product Name:{pname}</h1>
                <h1>Product Price:{price}</h1>
                <hr />
            </Fragment>
        })
    }
    </>
}
export default Product