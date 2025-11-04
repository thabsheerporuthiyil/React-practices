import { useState } from "react";

function InputHandle(){
    const [input,setInput]=useState("");

    function handle(e){
        setInput(e.target.value);
    }

    return (
        <div>
            <input type="text" onChange={handle} />
            {input ? <h1>{input}</h1>:""}
        </div>
    )
}
export default InputHandle;