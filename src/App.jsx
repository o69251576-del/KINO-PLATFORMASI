
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Layout from "./kino platformasi/Layout.jsx";
import Cartoons from "./kino platformasi/Cartoons.jsx"; // Home o'rniga Cartoons
import FantasyMovies from "./kino platformasi/FantasyMovies.jsx"; // About o'rniga FantasyMovies


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/Cartoons" element={<Cartoons/>} />
        <Route path="/FantasyMovies" element={<FantasyMovies/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;