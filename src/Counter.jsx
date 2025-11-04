//counter

import  { useState } from "react";


function Counter(){
  const [count,setCount]=useState(0);
  const addCount=()=>{
    setCount(c=>c+1)
  }
  const reset=()=>{
    setCount(0);
  }
  
  return (
    <div className="Counter">
      <h1>Counter: {count}</h1>
      <button onClick={addCount}>Add Count</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
export default Counter;