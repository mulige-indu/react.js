import React, { useMemo } from "react";

const ExpensiceCalculation = () => {

  // let result=useMemo(()=>{
  //     let sum=0;
  //     for (let i = 0; i < 100000000000; i++) {
  //         sum+=i;
  //     }
  //     return sum;

  // },[])

  let result=useMemo(()=>{
    let sum=0;
    for (let i = 0; i <10000000; i++) {
       sum+=i
    }
    return sum
  },[])


  return (
    <>
      <h1>ExpensiceCaluculation</h1>
      <h2>{result}</h2>
    </>
  );
};

export default ExpensiceCalculation;
