import React, { useEffect, useState } from 'react'

const Effect = () => {

    //agregamos un 
    const[users, setUsers] = useState([]);


    // funcion para hacer una peticion ala api json jsonplaceholder
    const getUsuarios = async ()=>{
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await res.json();

        setUsers(data)
    }

    //utilizar use effect para evitar ciclarse 
    useEffect(() => {
        getUsuarios();
    },[]);
    
    console.log(users);



    return (
        <>
            <div>Effect</div>
            {
                users.map((user) =>{
                    return <div key = {user.id} className='card'>
                        <div className='card-body'>{user.name}</div>
                    </div>
                })
            }
        </>
        
    )
}

export default Effect