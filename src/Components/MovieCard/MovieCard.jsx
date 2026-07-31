import React from "react";
import "./MovieCard.scss";
const MovieCard = ({ src, rank, alt, ...props }) => {
  return (
    <div className="movie-card">
       <span className="rank">{rank}</span>
      <div className="image-wrapper">
        {/* My First Commit */}
        <img src={src} {...props} alt={alt} />
        {/* My Comment */}
        
        </div>
   
    </div>
  );
};

export default MovieCard;
