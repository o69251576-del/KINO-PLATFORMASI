import React from 'react'
import {Card,CardBody,CardTitle,  CardText, Cardimg,} from "reactstrap";
const cardContainer = ({Movie}) => {
  return (
<div>
  <Card
  style={{
    width: '18rem'
  }}
>
  <img
    alt="Sample"
    src={movie.backdropPath}
  />
  <CardBody>
    <CardTitle tag="h5">
      {movie.title}
    </CardTitle>
    
    <CardText>
     {movie.overview}
    </CardText>
    
  </CardBody>
</Card>
</div>

  )
}

export default MovieCard;