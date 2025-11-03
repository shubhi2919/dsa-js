// Counter.js
import React, { useState } from "react";

const Counter = () => {
  let [counterVar, setCounterVar] = useState(0)
  return (
    <div>
      <h2>Counter: {counterVar}</h2>
      <button
        onClick={() => {
        setCounterVar(counterVar+1)
      }}
      >Increment</button>
      <button
        onClick={() => {
          setCounterVar(counterVar -1)
        }}
      >Decrement</button>
      <button
        onClick={() => {
          setCounterVar(counterVar = 0)
        }}
      >Reset</button>
    </div>
  );
};

export default Counter;