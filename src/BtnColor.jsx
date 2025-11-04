import React, { useState } from 'react'

function BtnColor() {
    const [color,setColor]=useState('');
    const [colorArr,setColorArr]=useState([]);
    const [clickColor,setClickColor]=useState([]);
    

    const click=()=>{
        setColorArr([...colorArr,color]);
        setClickColor(color);
    }

  return (
    <div>
      <input type="text" value={color} onChange={(e)=>setColor(e.target.value)} placeholder='Enter color' />
      <button onClick={click}
      style={{
        background:clickColor?clickColor:'white'
      }}
      >Btn</button>
    </div>
  )
}

export default BtnColor
