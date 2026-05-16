import React from 'react';
import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md"; 
import { FaPhoneSquareAlt } from "react-icons/fa";
import "./Loyha.css"

function Layout({ outlet }) {
  return (
    <div style={{ backgroundColor: "#000", padding: "20px" }}> 
      
      
      <nav style={{ width: "100%", height: "60px", backgroundColor: "#111", color: "white", display: "flex", alignItems: "center",  padding: "20px", borderRadius: "20px", marginBottom: "20px",justifyContent:"space-betwen",gap:"20px" }}>
        <h2>LOCHINBEK UZ</h2>
        
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Bosh sahifa</Link>
        <Link to="/Home" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link to="/About" style={{ color: "white", textDecoration: "none" }}>About</Link>
      
       
      </nav>

     
      <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
        
    
        <aside style={{ 
          width: "300px", 
          backgroundColor: "#111", 
          borderRadius: "20px", 
          padding: "20px", 
          color: "white",
          position: "sticky",
          top: "20px"
        }}>
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <img src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg" alt="Profil" style={{ width: "100%", borderRadius: "15px" }} />
            <h3 style={{ marginTop: "10px" }}>LOCHINBEK UZ</h3>
            <p style={{ color: "chartreuse", fontSize: "14px" }}>WEP DASTURCHI</p>
          </div>
          <hr style={{ borderColor: "#222" }} />
          <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <p> <MdEmail />lochinbek@example.com</p>
            <p><FaUser />LOCHINBEK</p>
            <p><FaPhoneSquareAlt /> +998 90 123 45 67</p>
          </div>
        </aside>

       
        <div style={{ flex: 1, backgroundColor: "#111", borderRadius: "20px", padding: "10px" }}>
          
         

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", padding: "50px", color: "white" }}>
            <h1>Men Haqimda</h1>
            <hr />
            <h5>MEN DASTURLASHDA SHU PAYTGACHA REACT HTML CSS BOTSTRAP VA JAVA SKRIPTNI ORGANDIM</h5>
            <h5>SHU ORGANGAN NARSALARIMNI AMALDA ISHLATA OLAMAN</h5>
            <h5>MENING MAQSADIM DASTURLASHNI YANA CHUQURROQ ORGANISh VA O'ZIMNI RIVOJLANTIRISH</h5>
            <h5>MENING ORZULARIMDAN BIRI BU SENIOR BOLSIH</h5>
            <br />
            <h5>MEN SAYTLARNI MUSTAQIL YASAY OLAMAN </h5>
            <h5> VA MEN SAYTGA DIZAYN BERISHNI YAHSHI KORAMAN</h5>
            <h5>MENNING MAQSADLARIM KOTTA</h5>
            <h5>MEN ALBATTA KELAJAKDA DASTURCHI BOLAMAN </h5>
            <button style={{ width: "150px", height: "30px", backgroundColor: "chartreuse", border: "none", borderRadius: "10px" }}>BATAFSIL KORISH</button>
          </div>

          <div style={{ color: "white", display: "flex", flexDirection: "column", gap: "20px", padding: "20px" }}>
            {outlet}
            <h1>Asbob Uskunalar</h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "25px", justifyContent: "center" }}>
              <div style={{ backgroundColor: "#212", width: "250px", height: "200px", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px", justifyContent: "center", alignItems: "center", display: "flex" }}>
                <img src="https://read.learnyard.com/content/images/2024/07/logo.png" alt="javascript" style={{ width: "150px", height: "100px", objectFit: "cover", borderRadius: "20px" }} />
              </div>
              <div style={{ backgroundColor: "#212", width: "300px", height: "200px", padding: "20px", borderRadius: "20px", color: "white", fontSize: "20px", justifyContent: "center", alignItems: "center", display: "flex" }}>
                <img src="https://media2.dev.to/dynamic/image/width=1280,height=720,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fjplnld3gptkremcqom5q.png" alt="react" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "20px" }} />
              </div>
              <div style={{ backgroundColor: "#212", width: "300px", height: "200px", borderRadius: "20px", color: "white", fontSize: "20px", justifyContent: "center", alignItems: "center", display: "flex" }}>
                <img src="https://miro.medium.com/0*CeeTkeAonousIrSm.png" alt="bootstrap" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "20px" }} />
              </div>
              <div style={{ backgroundColor: "#212", width: "300px", height: "200px", borderRadius: "20px", color: "white", fontSize: "20px", justifyContent: "center", alignItems: "center", display: "flex" }}>
                <img src="https://www.milesweb.com/blog/wp-content/uploads/2025/06/css-image-styling.png" alt="css" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "20px" }} />
              </div>
              <div style={{ backgroundColor: "#212", width: "300px", height: "200px", borderRadius: "20px", color: "white", fontSize: "20px", justifyContent: "center", alignItems: "center", display: "flex" }}>
                <img src="https://miro.medium.com/1*1u2p917cvlyP6SuHcq3t0Q.jpeg" alt="html" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "20px" }} />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
            <div style={{ backgroundColor: "#212", width: "450px", height: "90px", borderRadius: "20px", color: "white", display: "flex", padding: "7px", alignItems: "center" }}>
              <img src="https://cdn.pixabay.com/photo/2020/01/24/09/46/seo-4789789_1280.png" alt="seo" style={{ width: "100px", height: "70px", objectFit: "cover", borderRadius: "20px" }} />
              <h6 style={{ marginLeft: "10px" }}>Qidruv tizimning yahshilansihi</h6>
            </div>
            <div style={{ backgroundColor: "#212", width: "450px", height: "90px", borderRadius: "20px", color: "white", display: "flex", padding: "7px", alignItems: "center" }}>
              <img src="https://img.freepik.com/free-photo/web-design-technology-browsing-programming-concept_53876-163260.jpg" alt="design" style={{ width: "100px", height: "70px", objectFit: "cover", borderRadius: "20px" }} />
              <h6 style={{ marginLeft: "10px" }}>Kuchli Dizayn va kichik detallarga etibor berish</h6>
            </div>
          </div>

        </div> 

      </div> 

      <footer style={{ width: "100%", height: "60px", backgroundColor: "#111", color: "white", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "20px", borderRadius: "20px" }}>
        <h2>Footer</h2>
      </footer>
    </div>
  );
}

export default Layout;
