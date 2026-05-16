import React from 'react'
import { useNavigate } from 'react-router-dom'
import  "./Login.css";
import { Link } from "react-router-dom"; 
const Login = () => {
    const navigate = useNavigate();
  return (
    
      <div className='container' >
        
     <form >



 
      

        
         <input type="text" placeholder="Name" required /><br/><br/>
         <input type="email" placeholder="Email" required /><br/><br/>
         <input type="password" placeholder="Password" require/><br/><br/>
         <button onClick={() => navigate("/Layout")}>kirish</button><br/><br/>
        </form>
      </div>
       
        


    
  );
}

export default Login