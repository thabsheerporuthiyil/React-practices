import { useEffect, useState } from "react";

function UseEffect(){
    const [count,setCount]=useState(0);

    useEffect(()=>{
        // console.log("Count is : ", count);
        document.title=`Clicked ${count} times`
    },[count])

    const addCount=()=>{
        setCount(c=>c+1);
    }
    const minusCount=()=>{
        setCount(c=>c-1);
    }
    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={addCount}>Add</button>
            <button onClick={minusCount}>Minus</button>
        </div>
    )
}
export default UseEffect;