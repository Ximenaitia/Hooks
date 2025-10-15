import React, { useEffect, useState } from 'react'

const State = () => {
    //Agregamos un State
    const [state,setState]  = useState(0);
    console.log(state);
    /*setInterval(() => {
        console.log(state);
        setState(state + 1);
    },2000);*/
    //Usando el hook useEffect 
    //Lista de dependencias 

    useEffect(() => {
        console.log(state);
}, [state]); //Si el estado cambia se ejecuta el useEffect

    const handleClick = () => { 
        setState(state + 1);}


  return (
    <div>
      <h1>UsesState</h1>
      <hr />
      Cuenta: {state}
      <br />
      <button onClick={handleClick}>Aumentar</button>
    </div>
  )
}

export default State
