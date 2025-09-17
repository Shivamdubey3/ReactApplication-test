import { type } from '@testing-library/user-event/dist/type';
import React, { useReducer } from 'react'

const ReducerCounter = () => {

    var reducer=(count,action)=>{
        console.log(count,"count");
        console.log(action,"Action");
        switch (action.type) {
            case "ADD": return count+1;
            case "SUB": return count-1;

                
            default: return 0;
        }   
    }
    var[count,dispatchCount]=useReducer(reducer,0)
  return (
    <div>
      <h3>{count}</h3>
      <button onClick={()=>{dispatchCount({type:"ADD"})}}>+</button>
      <button onClick={()=>{dispatchCount({type:"SUB"})}}>-</button>
    </div>
  )
}

export default ReducerCounter
