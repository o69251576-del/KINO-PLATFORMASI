import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Todos = () => {
    
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
       
        axios.get('https://jsonplaceholder.typicode.com')
            .then(res => {
             
                setTodos(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Xatolik yuz berdi:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h2>JSONPlaceholder: Todo Ro'yxati</h2>
            
            
            {loading ? (
                <p>Ma'lumotlar yuklanmoqda...</p>
            ) : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    
                    {todos.map(todo => (
                        <li key={todo.id} style={{ 
                            borderBottom: '1px solid #ddd', 
                            padding: '10px',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <input 
                                type="checkbox" 
                                checked={todo.completed} 
                                readOnly 
                            />
                            <span style={{ 
                                marginLeft: '15px',
                                textDecoration: todo.completed ? 'line-through' : 'none',
                                color: todo.completed ? 'gray' : 'black'
                            }}>
                                {todo.title}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Todos;
