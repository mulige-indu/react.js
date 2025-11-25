import React, { memo, useCallback, useState } from 'react'
import Title from './Title'
import Count from './Count'
import Button from './Button'

const ParentComponent = () => {
    let [age,setage]=useState(20)
    let [salary,setsalary]=useState(300000)

    let handleIncrementage=useCallback(()=>{
        setage(age+1);
    },[age]);
    let handleIncrementsalary=useCallback(()=>{
        setsalary(salary+10000);
    },[salary]);
  return <>
    <Title/>
    <Count text="Age" data={age}/>
    <Button handleclick={handleIncrementage}>IncrementAge</Button>
    <Count text="Salary" data={salary}/>
    <Button handleclick={handleIncrementsalary}>IncrementSalary</Button>
  </>
}

export default memo(ParentComponent)