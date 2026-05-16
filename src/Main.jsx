import React from 'react'
import "./Main.css"
import styled from 'styled-components'
const Main = () => {
    const MyMain  = styled("h1")({
          color:"gold",
          fontSize:"100px",

    })
     const MyButton  = styled("button")({
          color:"black",
          backgroundColor:"beige",
          border:"none",
          boxShadow:"20px 20px 20px red"
         
    })
       const MyParagraf  = styled("p")({
          color:"black",
          backgroundColor:"beige",
          border:"none",
          boxShadow:"20px 20px 20px red",
          
         
    })
  return (
    <div>
    <MyMain>Get 3 months of premium for free</MyMain>
    <MyButton>get puls   5$</MyButton>
    <MyParagraf>Hey bro go get plus 5$ sell</MyParagraf>


    
    </div>
  )
}

export default Main;