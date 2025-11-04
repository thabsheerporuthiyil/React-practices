import { useEffect, useState } from "react";

function TimerUseEffect(){
    const [text,setText]=useState("Waiting...!")
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setText("This is after 3 seconds...!")
        },3000)
        return ()=>clearTimeout(timer);
    },[])
    return <h1>{text}</h1>
}
export default TimerUseEffect;