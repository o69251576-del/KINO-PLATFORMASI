
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Layout from "./Layout.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;