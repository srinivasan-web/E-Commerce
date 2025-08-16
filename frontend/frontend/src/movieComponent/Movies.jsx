import React from "react";
import "./index.css";

const Movies = ({ movieDetails }) => {
  const { poster, title, year, rating, awards, actors, plot, writer } =
    movieDetails;

  return (
    <div className="background">
      <img src={poster} alt={title} width="200" />
      <h1>{title}</h1>
      <h3>{awards}</h3>
      <p>
        <strong>Actors:</strong> {actors}
      </p>
      <p>
        <strong>Year:</strong> {year} | <strong>Rating:</strong> {rating}
      </p>
      <p>{plot}</p>
      <p>
        <strong>Writer:</strong> {writer}
      </p>
    </div>
  );
};

export default Movies;
