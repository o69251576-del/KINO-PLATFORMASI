import React from 'react'
import { useNavigate } from 'react-router-dom'
import  "./Login.css";
import { Link } from "react-router-dom"; 
const Login = () => {
    const navigate = useNavigate();
  return (
    
      <div className='container' >
        
     <form >
<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org">

  <rect width="400" height="400" fill="#000" />

  <path d="M120 130 Q140 100 160 130 Q140 160 120 130" fill="#005A9C" opacity="0.8" /> 
  <path d="M240 130 Q260 100 280 130 Q260 160 240 130" fill="#005A9C" opacity="0.8" /> 
  
  
  <path d="M100 220 Q200 320 300 220 Q200 280 100 220" fill="#A00000" />
  

  <text x="200" y="350" font-family="Impact, Charcoal, sans-serif" font-size="55" font-weight="bold" text-anchor="middle" fill="#FFF" letter-spacing="5">
    JOKER
  </text>
  
  
  <text x="200" y="380" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="#A00000" letter-spacing="10">
  MOVIE
  </text>
  

  <circle cx="110" cy="245" r="3" fill="#A00000" />
  <circle cx="290" cy="245" r="4" fill="#A00000" />
</svg>


 
      
        <br/><br/>
        
         <input type="text" placeholder="Name" required /><br/><br/>
         <input type="email" placeholder="Email" required /><br/><br/>
         <input type="password" placeholder="Password" require/><br/><br/>
         <button onClick={() => navigate("/Layout")}>kirish</button><br/><br/>
        </form>
      </div>
       
        


    
  );
}

export default Login