import React, { useState } from "react";

const Counter = () => {
    const[count,setCount] = useState(0);
  return (
    <div>
        <div className="text-8xl text-white text-center font-semibold mb-10">{count}</div>
      <div className="space-x-10"> 
        <button className="bg-green-700 text-white p-3 rounded-xl cursor-pointer" onClick={()=>setCount(count+1)}>Increment</button>
        <button className="bg-yellow-500 text-white p-3 rounded-xl cursor-pointer" onClick={()=>setCount(0)}>Reset</button>
        <button className="bg-red-700 text-white p-3 rounded-xl cursor-pointer" onClick={()=>setCount(count-1)}>Decrement</button>
      </div>
    </div>
  );
};

export default Counter;
