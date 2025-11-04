import { useState } from "react";

function ToDo(){
    const [task,setTask]=useState("")
    const [tasks,setTasks]=useState([]);
    

    function addTasks(){
        if(task.trim()==="")return;
        setTasks([...tasks,task]);
        setTask('');
    }

    function deleteTasks(index){
        let updated=tasks.filter((_,i)=>i!==index)
        setTasks(updated)
    }

    return (
        <div>
            <h1>To Do</h1>
            <input type="text" value={task} onChange={(e)=>setTask(e.target.value)} placeholder="Enter tasks here...!" />
            <button onClick={addTasks}>Add</button>
            <ul>
                {tasks.map((t,index)=>(
                    <li>
                        {t} <button onClick={()=>deleteTasks(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default ToDo;