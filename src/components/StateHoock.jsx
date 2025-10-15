import React, {  useEffect, useState } from 'react'

const StateHoock = () => {
//Declaramos una nueva variable de estado
//  utlizando el hookc useState

    const [count, setCount] = useState(0);


//Actualizamos el título de la página mediante el hoock useEffect
useEffect(() => {
    document.title = `You clicked ${count} times`;

});

  return (
    <div>
      <p>You clicked {count} times</p>

<button onClick={() => setCount(count+1)}>Click me</button>

    </div>
  )
}

export default StateHoock
