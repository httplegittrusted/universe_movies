import React from "react";
import { Link } from "react-router-dom";
import "./movie.css";

const MovieCard = ({ movie }) => {
  if (!movie) {
    return null;
  }

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "/no-poster.png";
      return (
        <Link
        to={`/movie/${movie.imdbID}`}
        className="movie-card-link"
        aria-label={`View details about ${movie.Title || "Untitled Movie"}`}
        >
            <div className="movie-card">
                <img
                src={poster}
                alt={movie.Title || "Movie poster"}
                onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/no-poster.png";
                }}
                />
                <div className="movie-card-content">
                    <h3>{movie.Title || "Untitled Movie"}</h3>
                    <p>
                        <strong>Year:</strong> {movie.Year || "Unknown"}
                    </p>
                    <p>
                        <strong>Type:</strong> {movie.Type || "Unknown"}
                    </p>
                    {movie.imdbRating && movie.imdbRating !== "N/A" && (
                        <p>
                            <strong>IMDb:</strong> ⭐ {movie.imdbRating}
                        </p>
                        )}
                </div>
            </div>
        </Link>
    );
};
export default MovieCard;