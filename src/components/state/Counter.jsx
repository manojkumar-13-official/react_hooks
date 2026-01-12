import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const handleIncrement = () =>{
    setCount((prevCount)=>(prevCount+1));
  }
  const handleDecrement = () =>{
    setCount((prevCount)=>(prevCount-1));
  }
  const handleReset = () =>{
    setCount(0);
  }
  return (
    <div className="flex justify-center items-center h-screen flex-col">
      <div className="text-8xl text-white text-center font-semibold mb-10">
        {count}
      </div>
      <div className="space-x-10">
        <button
          className="bg-green-700 text-white p-3 rounded-xl cursor-pointer"
          onClick={handleIncrement}
        >
          Increment
        </button>
        <button
          className="bg-yellow-500 text-white p-3 rounded-xl cursor-pointer"
          onClick={handleReset}
        >
          Reset
        </button>
        <button
          className="bg-red-700 text-white p-3 rounded-xl cursor-pointer"
          onClick={handleDecrement}
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Counter;
