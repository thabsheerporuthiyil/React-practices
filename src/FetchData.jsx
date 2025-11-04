import { useEffect, useState } from "react";

function FetchData(){
    const [data,setData]=useState([]);

    useEffect(()=>{
        fetch("https://dummyjson.com/quotes")
        .then(res=>res.json())
        .then(data=>setData(data.quotes))
    },[])

    return <h2>{data ? JSON.stringify(data) : "Loading...!"}</h2>
}
export default FetchData;