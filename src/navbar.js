import react from "react";
import { BrowserRouter, Routes,Route,link } from "react-router-dom";
import React from 'react'

const navbar = () => {
  return (
    <BrowserRouter>
    <nav>
        <link to="/">BOSH SAHIFA</link>
        <link to="/about">BIZ HAQIMIZDA</link>
        <link to="/contact">BIZNING CONTACT LARIMIZ</link>

    </nav>
    <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<about/>}/>
        <Route path='/contact' element={<contact/>}/>
    </Routes>
    </BrowserRouter>
  );
}
function Home(){
    return <h1>bu home page</h1>
}
function About(){
    return <h1>bu about page</h1>
}
function Contact(){
    return <h1>bu contact page</h1>
}

export default navbar;