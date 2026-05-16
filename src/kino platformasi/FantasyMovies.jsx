import React from 'react';
import { Link } from "react-router-dom";
import "./Layout.css";

const fantasyMovies = [
  {
    id: 1,
    title: "Harry Potter",
    img: "https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg"
  },
  {
    id: 2,
    title: "Lord of the Rings",
    img: "https://image.tmdb.org/t/p/w500/56zTpe2xvaA4alU51sRWPoKPYZy.jpg"
  },
  {
    id: 3,
    title: "Hobbit",
    img: "https://image.tmdb.org/t/p/w500/xT98tLqatZPQApyRmlPL12LtiWp.jpg"
  }
];

function FantasyMovies() {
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

      {/* FANTASY GRID */}
      <div className="movies">
        <h2>🧙 Fantasy Movies</h2>

        <div className="grid">
          {fantasyMovies.map((movie) => (
            <div key={movie.id} className="card">
              <img src={movie.img} alt={movie.title} />
              <div className="overlay">
                <h3>{movie.title}</h3>
                <button className="watch-btn">Watch</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">© 2026 NETFILM</footer>
    </div>
  );
}

export default FantasyMovies;