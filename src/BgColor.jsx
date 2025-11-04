//Dark and light theme

import { useState } from 'react'

function BgColor() {
    const [isDark,setIsDark]=useState(true);
    const bgChange=()=>{
        setIsDark(!isDark);
    }
  return (
    <div style={{
        backgroundColor:isDark?"black":"white",
        color:isDark?"white":"black",
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
    }}>
      <h1>{isDark?"Dark Mode":"Light Mode"}</h1>
      <button onClick={bgChange} style={{
        color: isDark?"black":"white",
        backgroundColor:isDark?"white":"black",
      }}>Switch theme</button>
    </div>
  )
}

export default BgColor;