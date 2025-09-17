import React from 'react'
import { useState } from 'react'

const UseStateData01 = () => {
    const[name,setName]=useState("Anuj");
    const changeName=()=>{
        console.log(name);
        setName("Aryan")
        console.log(name);
    }
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={changeName}>Change Name</button>
    </div>
  )
}

export default UseStateData01
