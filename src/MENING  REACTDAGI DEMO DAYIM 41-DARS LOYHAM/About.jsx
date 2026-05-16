import React from 'react'
import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { IoLanguageSharp } from "react-icons/io5";
import { MdGroupAdd } from "react-icons/md";
import { PiStudentFill } from "react-icons/pi";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaRegAddressCard } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";
import "./Loyha.css" 
const FantasyMovis = () => {
  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center", flexDirection:"column"}}>
       <nav style={{ width: "100%", height: "60px", backgroundColor: "#112", color: "white", display: "flex", alignItems: "center", gap: "20px", padding: "0 20px", borderRadius: "20px" }}>
              <h2>LOCHINBEK UZ</h2>
              <Link to="/" style={{ color: "white", textDecoration: "none" }}>Bosh sahifa</Link>
              <Link to="/Home" style={{ color: "white", textDecoration: "none" }}>Home</Link>
              <Link to="/About" style={{ color: "white", textDecoration: "none" }}>About</Link>
            </nav>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",fontSize:"20px",color:"white",backgroundColor:"#200",padding:"20px",borderRadius:"20px",marginTop:"20px"}}>
          <h1>Men haqimda</h1>
          <p><FaUser />  lochinbek</p>
          <p><IoLanguageSharp />  Uzbek</p>
          <p><PiStudentFill />  O'quvchi</p>
          <p><MdGroupAdd />  Junior 83</p>
        </div>
        <header className='HomeHeader'  style={{flexDirection:"column"}}>
                <h1>MEN JUNIORDA OQIYMAN </h1>
        </header>
        <footer style={{ width: "100%", height: "60px", backgroundColor: "#102", color: "white", display: "flex", alignItems: "center", gap: "20px", padding: "0 20px", borderRadius: "20px" }}>
          <h4>LOCHINBEK UZ</h4>
          <p><BiSupport />Support:LOCHINBEK UZ</p>
          <p><FaPhoneSquareAlt />Phone number: +998 90 123 45 67</p>
          <p><MdEmail />Email: lochinbek@example.com</p>
          <p><FaRegAddressCard />Address: Toshkent, O'zbekiston</p>
        </footer>
          
        
    </div>
  );
};

export default FantasyMovis;