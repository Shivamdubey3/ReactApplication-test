import React, { use, useState } from 'react'

const UseStateDataCounter = () => {
    var[Counter,setCounter]=useState(0);
    var increment=()=>{
        Counter=Counter+1;
        setCounter(Counter);
    }
    var decrement=()=>{
        Counter=Counter-1;
        setCounter(Counter);
    }
  return (
    <div>
      <h3>{Counter}</h3>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  )
}

export default UseStateDataCounter
