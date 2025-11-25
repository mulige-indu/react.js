
import Box from "./Box"

let Parent =()=>{
        let skills=["HTML","CSS","javascript","reactjs"]
        let employee={
            ename:"siri",
            eid:101,
            salary:100000,
            designation:"ASE",
            location:"Hyd",
            skills:["Reactjs","Jest","Tailwinds","Webpack","Postman","rollup"]
        }
    return <>
        <Box ename="shashi" age={30} ismarried={true} skills={skills} empdata={employee}></Box>
        {/* <Box ename="Raj"></Box>
        <Box ename="Vishal"></Box>
        <Box ename="satya"></Box>
        <Box ename="Teja"></Box>
        <Box ename="indu"></Box> */}
    </>
}

export default Parent