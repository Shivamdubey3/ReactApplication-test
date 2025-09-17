import React, { useRef } from 'react'

const UseRefHook = () => {
    var h1Conatiner=useRef(null);
    var divContainer=useRef(null);
    var formContainer=useRef(null);
    var changeH1=()=>{
        console.log(h1Conatiner);
        h1Conatiner.current.style.color="blue";
        h1Conatiner.current.style.backgroundColor="pink" 
    }
    var changeDiv=()=>{
        divContainer.current.style.border="2px solid red"
    }
    var loadData=()=>{
        console.log(formContainer.current.children[0].id);
        console.log(formContainer.current.children[1].id);
        console.log(formContainer.current.children[2].id);
        formContainer.current.children[0].value="ABC";
        formContainer.current.children[1].value="PQR";
        formContainer.current.children[2].value="XYZ";
    }
  return (
    <div ref={divContainer} onClick={changeDiv}>
      <h1 ref={h1Conatiner} onClick={changeH1}>Welcome to UseRef Hook</h1>
      <form ref={formContainer}>
        <input type='text' id='first'/>
        <input type='text' id='second'/>
        <input type='text' id='third'/>
      </form>
      <button onClick={loadData}>Load</button>
    </div>
  )
}

export default UseRefHook
