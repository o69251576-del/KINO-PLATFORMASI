import React, { useEffect, useState } from "react";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [video, setVideo] = useState(null);
  const [search, setSearch] = useState("");

  // 🔥 BACKENDDAN OLISH
  useEffect(() => {
    fetch("http://localhost:5000/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  // 🔍 SEARCH
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    fetch(`http://localhost:5000/search?q=${value}`)
      .then(res => res.json())
      .then(data => setMovies(data));
  };

  return (
    <div style={{ padding: "20px", color: "white", background: "#111" }}>

      {/* SEARCH */}
      <input
        placeholder="Search movie..."
        value={search}
        onChange={handleSearch}
        style={{ padding: "10px", marginBottom: "20px" }}
      />

      {/* CARDS */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {movies.map(movie => (
          <div key={movie.id} style={{ width: "200px" }}>
            <img src={movie.img} width="100%" />

            <h3>{movie.title}</h3>

            <button onClick={() => setVideo(movie.video)}>
              Watch
            </button>
          </div>
        ))}
      </div>

      {/* VIDEO PLAYER */}
      {video && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "black"
        }}>
          <video controls autoPlay style={{ width: "100%", height: "100%" }}>
            <source src={video} />
          </video>

          <button onClick={() => setVideo(null)}>
            Close
          </button>
        </div>
      )}

    </div>
  );
}

export default Movies;