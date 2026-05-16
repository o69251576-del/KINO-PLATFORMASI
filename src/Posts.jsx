import React from 'react'
import { useState,useEffect } from 'react'
import coments from "./coments.css"
import axios from 'axios';
const todos = () => {
    const [todos,settodos]=useState([]);
    useEffect( () => {
        axios
        .get("https://jsonplaceholder.typicode.com/todos") 
        .then((res) => settodos(res.data));
    }, []);
  return (
    <div className="todos">
   <h2>:</h2>
   <hr/>
   <div >
   {todos.map((todos) =>(
    <div key={todos.id} className='todoskey'>
    <h4>{todos.id}</h4>
    <p>{todos.title}</p>
    <p>{todos.completed}</p>
    </div>

   ))}
   </div>

    </div>

  )
}

export default Posts;