import React from 'react'
import { useState,useEffect } from 'react'
import coments from "./coments.css"
const tados = () => {
    const [tados,settados]=useState([]);
    useEffect( () => {
        fetch("https://jsonplaceholder.typicode.com/todos")
        .then(res  => res.json())
        .then(data =>  settados(data))
    }, []);
  return (
    <div className="tados">
   <h2>:</h2>
   <hr/>
   <div >
   {tados.map((todos) =>(
    <div key={todos.id} className='tadoskey'>
    <h4>{tados.id}</h4>
    <p>{tados.completed}</p>
    <p>{tados.title}</p>
    </div>

   ))}
   </div>

    </div>

  )
}

export default tados;