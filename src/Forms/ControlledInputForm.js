import React, { use } from 'react'
import { useState } from 'react';
const ControlledInputForm = () => {
var [uname,setUname]=useState();
var [uemail,setUemail]=useState();
var [uage,setUage]=useState();
var [people,setPeople]=useState([]);

var handleSubmit=(event)=>{
    event.preventDefault();
    if(uname && uemail && uage){
        var person={uname,uemail,uage};
        setPeople((p)=>{return[...p,person]})
        setUname('');
        setUemail('');
        setUage('');
    }
}

var changeUname=(event)=>{
    setUname(event.target.value);
}
var changeUemail=(event)=>{
    setUemail(event.target.value);
}
var changeUage=(event)=>{
    setUage(event.target.value);
}
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>User Name</label>
        <input type='text' id='uname' onChange={changeUname} value={uname}/><br/>
        
        <label>User Email</label>
        <input type='email' id='uemail' onChange={changeUemail} value={uemail}/><br/>

        <label>User Age</label>
        <input type='age' id='uage' onChange={changeUage} value={uage}/><br/>

        <button type='submit'>Submit</button>

        <h2>User Name: {uname}</h2>
        <h2>User Email: {uemail}</h2>
        <h2>User Age: {uage}</h2>
        {people.map((person,index)=>{
            var {uname,uemail,uage}=person;
            return(
                <div key={index}>
                    <h3>{index+1} Name: {uname}</h3>
                    <h3>Email: {uemail}</h3>
                    <h3>Age: {uage}</h3>
                </div>
            )
        })}
      </form>
    </div>
  )
}

export default ControlledInputForm
