import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const movies = [
  {
    id: 1,
    title: "Joker",
    video: "http://localhost:5000/videos/joker.mp4",
    img: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
  },
  {
    id: 2,
    title: "Batman",
    video: "http://localhost:5000/videos/batman.mp4",
    img: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
  },
  {
    id: 3,
    title: "Avengers",
    video: "http://localhost:5000/videos/avengers.mp4",
    img: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"
  }
];

// 🔥 ALL MOVIES API
app.get("/movies", (req, res) => {
  res.json(movies);
});

// 🔍 SEARCH API
app.get("/search", (req, res) => {
  const q = req.query.q?.toLowerCase() || "";
  const result = movies.filter(m =>
    m.title.toLowerCase().includes(q)
  );
  res.json(result);
});

// 🎬 SINGLE MOVIE
app.get("/movie/:id", (req, res) => {
  const movie = movies.find(m => m.id == req.params.id);
  res.json(movie);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});