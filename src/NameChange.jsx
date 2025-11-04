import React, { useState } from 'react'

function NameChange() {
    const [name,setName]=useState("Click the button to show my name");
    const [isEmployed,setIsEmployed]=useState(false);
    const showName=()=>{
        setName("Thabsheer")
    }
    const checkEmp=()=>{
        setIsEmployed(!isEmployed);
    }
  return (  
    <div>
      <p>Name:{name}</p>
      <button onClick={showName}>Click</button>
      <p>isEmployed: {isEmployed ? "Yes":"No"}</p>
      <button onClick={checkEmp}>Check</button>
    </div>
  )
}

export default NameChange;

