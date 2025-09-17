import React from 'react'

const UseStateData = () => {
    var name="Anuj"
    var changeName=()=>{
        console.log(name);
        name="Aryan";
        console.log(name);
    }
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={changeName}>Change Name</button>
    </div>
  )
}

export default UseStateData
