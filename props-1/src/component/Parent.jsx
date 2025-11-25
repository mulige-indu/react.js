import Demo from "./Demo"
import jsondata from "./MOCK_DATA.json"
let Parent=()=>{
    console.log(jsondata);
    
    let product =[
        {
            pid:101,
            pname:"Hp laptop",
            price:60000
        },
        {
            pid:102,
            pname:"Dell laptop",
            price:70000
        },
        {
            pid:103,
            pname:"Lenovo laptop",
            price:80000
        }
    ]
    return <>
        <Demo data={product} jdata={jsondata}></Demo>

    </>
}
export default Parent