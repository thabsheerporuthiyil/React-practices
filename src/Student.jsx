//Props

import React from 'react'

function Student(props) {
  return (
    <div>
      <h1>My name is {props.name}</h1>
      <h1>My Age is {props.age}</h1>
    </div>
  )
}

export default Student;
