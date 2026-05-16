import React from 'react'
import { Link } from "react-router-dom"; 
import "./Loyha.css"
const Home = () => {
  return (
    <div>
      <nav style={{ width: "100%", height: "60px", backgroundColor: "#112", color: "white", display: "flex", alignItems: "center", gap: "20px", padding: "0 20px", borderRadius: "20px" }}>
             <h2>LOCHINBEK UZ</h2>
             <Link to="/" style={{ color: "white", textDecoration: "none" }}>Bosh sahifa</Link>
             <Link to="/Home" style={{ color: "white", textDecoration: "none" }}>Home</Link>
             <Link to="/About" style={{ color: "white", textDecoration: "none" }}>About</Link>
           </nav>
      <header style={{ display: "flex",  alignItems: "center",justifyContent:"center",padding:"40px", flexDirection:"column" }}>
        <h1>MENING HOBILARIM</h1>
        <div style={{ display: "flex", gap: "20px", backgroundColor: "#200", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px" }}>
          <h3>Sayt yasash</h3>
          <h3>Kod yozish</h3>
          <h3>Dizaynerlik</h3>
        </div>
        
      </header>
  
  
  <mian style={{ display: "flex", gap: "20px",justifyContent:"center",alignItems:"center",flexDirection:"column", textAlign:"center",  padding:"20px" }}>
   <div style={{ display: "flex", gap: "20px", backgroundColor: "#200", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px",flexDirection:"column" }}>
    <h2>Nega Aynan Junior</h2>
    <h3>Chunki Juniorda Sifatli Dars beriladi</h3>
    <h3>O'tuvchilar bilmaganimmni Tushuntiradi</h3>
   </div>
   
  </mian>
<div>
   <main style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", textAlign: "center", minHeight: "900px", padding: "20px" }}>
        <h1>MEN ENDI REAL LOYHALAR QILA OLAMAN</h1>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "25px", justifyContent: "center" }}>
          <div style={{ backgroundColor: "#212", width: "400px", height: "350px", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px" }}>
            <img src="https://read.learnyard.com/content/images/2024/07/logo.png" alt="javascript" style={{ width: "300px", height: "200px", objectFit: "cover", borderRadius: "20px" }} />
            <h3>Java script bilan unga aql beramiz</h3>
          </div>

          <div style={{ backgroundColor: "#212", width: "400px", height: "350px", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px" }}>
            <img src="https://media2.dev.to/dynamic/image/width=1280,height=720,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fjplnld3gptkremcqom5q.png" alt="react" style={{ width: "300px", height: "200px", objectFit: "cover", borderRadius: "20px" }} />
            <h3>React orqali intfeys yasay olamiz</h3>
          </div>

          <div style={{ backgroundColor: "#212", width: "400px", height: "350px", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px" }}>
            <img src="https://wpdean.com/wp-content/uploads/2024/05/what-is-bootstrap.jpg" alt="bootstrap" style={{ width: "300px", height: "200px", objectFit: "cover", borderRadius: "20px" }} />
            <h3>Botstrab sayitidan Navbar,cardlarni olib ishlata olamiz</h3>
          </div>

          <div style={{ backgroundColor: "#212", width: "400px", height: "350px", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px" }}>
            <img src="https://www.milesweb.com/blog/wp-content/uploads/2025/06/css-image-styling.png" alt="css" style={{ width: "300px", height: "200px", objectFit: "cover", borderRadius: "20px" }} />
            <h3>Css orqali dizayn beramiz</h3>
          </div>

          <div style={{ backgroundColor: "#212", width: "400px", height: "350px", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px" }}>
            <img src="https://miro.medium.com/1*1u2p917cvlyP6SuHcq3t0Q.jpeg" alt="html" style={{ width: "300px", height: "200px", objectFit: "cover", borderRadius: "20px" }} />
            <h3>Html orqali saytni skletini qilamiz</h3>
          </div>
        </div>
      </main>

</div>
     
   </div>   
  )
}

export default Home;