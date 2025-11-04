import { useEffect, useState } from "react";

function FetchModel(){
    const [data,setData]=useState([])

    useEffect(()=>{
        fetch('https://dummyjson.com/quotes')
        .then(res=>res.json())
        .then(result=>setData(result.quotes.slice(0,10)))
        .catch(err=>console.log(err))
    },[])

    return (
        <div>
            <h2>Quotes</h2>
            <ol>
                {data.map(quote=>(
                    <li key={quote.id}>{quote.quote}</li>
                ))}
            </ol>
        </div>
    )
}
export default FetchModel;