import React, { useState } from 'react'
import { memo } from 'react';
const Title = () => {
    console.log("re-rendeing");
    
    let [age,setage]=useState(0);
  return <>
    <h1>Welcome to hyd</h1>
    <h1>age:{age}</h1>
    <button onClick={()=>{setage(age+1)}}>Increment Age</button>
  </>
}

export default memo(Title)