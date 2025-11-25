import Demo1 from "./Demo1"
import jsondata1 from "./MOCK_DATA1.json"
let Parent1=()=>{
    console.log(jsondata1);
    
    let student =[
        {
            sname:"indu",
            sid:1
        },
        {
           sname:"sachin",
            sid:2
        },
    ]
    return <>
        <Demo1 data1={student} jdata1={jsondata1}></Demo1>

    </>
}
export default Parent1