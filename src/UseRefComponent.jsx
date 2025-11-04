import { useRef } from "react";

function UseRefComponent(){
    const inputRef=useRef(null);

    console.log("Component rendered");

    const handleClick=()=>{
        inputRef.current.focus();
    }
    return (
        <div>
            <input ref={inputRef} type="text" placeholder="Type here..." /><br />
            <button onClick={handleClick}>Click Me</button>
        </div>
    )
}
export default UseRefComponent;