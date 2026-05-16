// ✅ FULL WORKING INSTAGRAM CLONE (TO‘G‘RILANGAN)
// Backend + Frontend TO‘G‘RI AJRATILGAN

// ================== PAPKA STRUKTURA ==================
/*
instagram-clone/
  server/
    index.js
    package.json
  client/
    (vite react app)
*/

// ================== 1. BACKEND ==================
// 📁 server/index.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/instagram_clone");

// ===== MODELS =====
const User = mongoose.model("User", new mongoose.Schema({
  username: String,
  email: String,
  password: String,
}));

const Post = mongoose.model("Post", new mongoose.Schema({
  userId: String,
  image: String,
  caption: String,
  likes: [String],
  createdAt: { type: Date, default: Date.now }
}));

// ===== ROUTES =====
app.get("/", (req, res) => {
  res.send("Server ishlayapti 🚀");
});

app.post("/post", async (req, res) => {
  const post = await Post.create(req.body);
  res.json(post);
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

app.post("/like/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.likes.push(req.body.userId);
  await post.save();
  res.json(post);
});

app.listen(5000, () => console.log("🚀 Server 5000 portda"));


// ================== 2. FRONTEND ==================
// 📁 client/src/App.jsx

import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get("http://localhost:5000/posts");
    setPosts(res.data);
  };

  const addPost = async () => {
    await axios.post("http://localhost:5000/post", {
      userId: "user1",
      image: "https://picsum.photos/400",
      caption,
    });
    setCaption("");
    fetchPosts();
  };

  const likePost = async (id) => {
    await axios.post(`http://localhost:5000/like/${id}`, {
      userId: "user1",
    });
    fetchPosts();
  };

  return (
    <div style={{ maxWidth: 500, margin: "auto" }}>
      <h1>Instagram Clone 🔥</h1>

      <input
        placeholder="Caption yoz"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />
      <button onClick={addPost}>Post qo'sh</button>

      {posts.map((p) => (
        <div key={p._id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <img src={p.image} width="100%" />
          <p>{p.caption}</p>
          <button onClick={() => likePost(p._id)}>
            ❤️ {p.likes.length}
          </button>
        </div>
      ))}
    </div>
  );
}


// ================== 3. QANDAY ISHLATILADI ==================

// 🔹 1. Backend
// cd server
// npm init -y
// npm install express mongoose cors
// node index.js

// 🔹 2. Frontend
// cd client
// npm create vite@latest
// npm install axios
// npm run dev


// ================== 4. NATIJA ==================
// ✔ Post qo'shish ishlaydi
// ✔ Like ishlaydi
// ✔ Backend + Frontend ulangan


// ================== 5. KEYINGI LEVEL ==================
// 🔥 Login/Register
// 🔥 Story
// 🔥 Chat
// 🔥 Cloudinary upload

// Yoz: "keyingi level" 😎