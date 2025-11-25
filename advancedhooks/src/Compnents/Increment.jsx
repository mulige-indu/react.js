import React, { useState } from "react";
import ExpensiceCalculation from "./ExpensiceCalculation";

const Increment = () => {
  let [count, setCount] = useState(0);
  return (
    <>
      <h1>{count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >Incrmenent</button>
      <button
        onClick={() => {
          setCount(count - 1);
        }}
      >Decrement</button>
      <ExpensiceCalculation/>
    </>
  );
};

export default Increment;
