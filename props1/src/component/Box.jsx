import Employee from "./Employee"
import Product from "./Product"
import Test from "./Test"

let Box=()=>{

    let Employees=[
        {
            ename:undefined,
            eid:11,
            salary:28734
        },
        {
            ename:"indu",
            eid:undefined,
            salary:23894
        },
        {
            ename:"sachin",
            eid:13,
            salary:undefined
        }
    ]

    return <>
        <Employee data={Employees}></Employee>
    </>

    // let Products =[
    //        {
    //         pid : 101,
    //         pname : undefined,
    //         price : 20000
    //        },
    //        {
    //         pid : 102,
    //         pname : "dell laptop",
    //         price : undefined
    //        },
    //        {
    //         pid : undefined,
    //         pname : "Hp laptop",
    //         price : 60000
    //        }
    //     ]
    // return <>
        

    //     <Product data={Products}></Product>
        {/* /* <Test ename="Raj" salary={40000}></Test>
        <Test ename="vishal" ></Test>
        <Test salary={38743 }></Test> */}
    // </>
}
export default Box