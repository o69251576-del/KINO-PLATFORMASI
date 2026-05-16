import React from 'react'
import "./Hero.css"
function Layout  ({children})  {
  return (
    <div>
        <nav className='navbar'>
          <a href="HOME">HOME</a>
          <a href="ABOUT">ABOUT</a>
          <a href="ME">ME</a>



          

        </nav>
       
        <footer>
            <h2>footer</h2>
        </footer>
    </div>
  )
}

export default Layout