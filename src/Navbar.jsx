import React from 'react';
import styled from 'styled-components';

const Navbar = () => {
    const MyHeading = styled("h1")({
    color:"blue",
    backgroundColor:"red",
    display:"flex",
    height:"90px",
    borderRadius:"20px",
    alignItems:"center"

    })
    
  return (
    <div>
   <MyHeading>Sportify</MyHeading>
   
  
    </div>
  );
};

export default Navbar;