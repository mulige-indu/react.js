import { Fragment,useState } from "react";

let Demo=()=>{
    let [skills,setSkills]=useState(["HTML","CSS","javascript","Reactjs"])
    let [userDetails,setUserdetails]=useState({
        username:"sachin",
        ismarried:true
    })
    console.log(skills);
    console.log(userDetails);
    
    let {username,ismarried,age}=userDetails
    return <>
    <h2>Demo</h2>
    {
        skills.map((ele,index)=>{
            return <Fragment key={index}>
                <h1>{ele}</h1>
            </Fragment>
        })
    }
    <h1>{username}</h1>
    </>
}
export default Demo