import { useState } from "react"

function Form(){
    const [value,setValue]=useState({
        name:"",
        email:"",
        password:""
    })
    return (
        <div>
            <h4>Form Validation</h4><br />
            <label for="name">Name: </label>
            <input type="text" placeholder="Enter your name: " name="name" />
            <label for="email">E-mail: </label>
            <input type="email" placeholder="Enter your e-mail: " name="email" />
            <label for="password">Password: </label>
            <input type="password" placeholder="Enter your password: " name="password" />
        </div>
    )
}