function EventHandler(){
    const handleClick=(name)=>{
        alert(`${name} Button clicked..!`)
    }
    return (
        <button onClick={()=>handleClick('Thabsheer')}>Click</button>
    )
}
export default EventHandler;