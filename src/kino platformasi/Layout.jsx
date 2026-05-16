import React from 'react';
import { Link } from "react-router-dom";
import "./Layout.css";

const movies = [
  {
    id: 1,
    title: "Joker",
    img: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 2,
    title: "Avengers",
    img: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
  },
  {
    id: 3,
    title: "Batman",
    img: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
  },
];

function Layout({ children }) {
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

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>JOKER</h1>
          <p>Qorong‘i va real kino tajribasi</p>
          <button>▶ Play</button>
        </div>
      </section>

      {/* MOVIES */}
      <main className="movies">
        <h2>🔥 Trending Movies</h2>

        <div className="grid">
          {movies.map((movie) => (
            <div key={movie.id} className="card">
              <img src={movie.img} alt={movie.title} />
              <div className="overlay">
                <h3>{movie.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {children}
      </main>

      <footer className="footer">© 2026 NETFILM</footer>
    </div>
  );
}

export default Layout;