function Button(){
//   let count=0;
//   const handleClick=(name)=>{
//     if(count<3){
//       count++;
//       console.log(`${name} you clicked me ${count} times`);
//     }
//     else{
//       console.log(`${name}, don't click me`);
//     }
//   }

    let handleClick=(e)=>e.target.textContent="OUCH!😔";
    return (<button onClick={(e)=>handleClick(e)}>Click Me😀</button>);
}
export default Button;