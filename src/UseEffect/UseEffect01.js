import React, { useEffect, useState } from 'react'

const UseEffect01 = () => {
    var [name, setName] = useState("Shivam")
    var [initial, setInitial] = useState("Lucky")
    var [mount, setMount] = useState(false)
    var changeName = () => {
        setName("Shivam Dubey")
    }
    var changeInitial = () => {
        setInitial("Lucky Dubey")
        setMount(true)
    }
    useEffect(() => {
        if(mount==true)
       alert("Hello,Good Evening User")
    else{
        setMount(false)
    }
    },[initial,mount]);
  return (
    <div>
      <h1>{name}</h1>
      <button onClick={changeName}>Change Name</button>

      <h1>{initial}</h1>
      <button onClick={changeInitial}>Change Initial</button>
    </div>
  )
}

export default UseEffect01
