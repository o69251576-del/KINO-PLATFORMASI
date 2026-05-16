import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Layout.css";

// ================= CARTOONS =================
export default function Cartoons() {
  const [cartoons, setCartoons] = useState([]);
  const [video, setVideo] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5001/cartoons")
      .then(res => res.json())
      .then(data => setCartoons(data));
  }, []);

  return (
    <div className="app">

      {/* NAVBAR (QO'SHILDI) */}
      <nav className="navbar">
        <h1 className="logo">NETFILM</h1>

        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/Cartoons">Movies</Link>
          <Link to="/FantasyMovies">Fantasy</Link>
        </div>

        <div className="search">
          🔍
          <input placeholder="Search movie..." />
        </div>
      </nav>

      {/* CARDS */}
      <div className="movies">
        <h2>🎬 Cartoons</h2>

        <div className="grid">
          {cartoons.map(item => (
            <div className="card" key={item.id}>
              <img src={item.img} alt={item.title} />

              <div className="overlay">
                <h3>{item.title}</h3>
                <button onClick={() => setVideo(item.video)}>
                  Watch
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* VIDEO PLAYER */}
    {/* VIDEO PLAYER */}
{video && (
  <div className="modal">
    {/* src atributini to'g'ridan-to'g'ri video tegiga yozdik, shunda u aniq ishlaydi */}
    <video src={video} controls autoPlay width="100%">
      Sizning brauzeringiz videoni qo'llab-quvvatlamaydi.
    </video>

    <button onClick={() => setVideo(null)} className="close-btn">Close</button>
  </div>
)}

    </div>
  );
}


// ================= FANTASY =================
export function FantasyMovies() {
  const [video, setVideo] = useState(null);

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h1 className="logo">NETFILM</h1>

        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/Cartoons">Movies</Link>
          <Link to="/FantasyMovies">Fantasy</Link>
        </div>

        <div className="search">
          🔍
          <input placeholder="Search movie..." />
        </div>
      </nav>

      <div className="video-section">
        <h2>🧙 Fantasy Movie</h2>

        <div className="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/VT7G6DlTKEU"
            title="Fantasy"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <footer className="footer">© 2026 NETFILM</footer>

    </div>
  );
}