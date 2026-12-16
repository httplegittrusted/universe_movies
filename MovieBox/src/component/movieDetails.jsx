import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./movie.css";

const API_KEY = '85fb8aa';

//Manual map of IMDB IDs to YouTube embed URLs for trailers
const trailerUrls = {
    "tt1375666": "https://www.youtube.com/embed/YoHD9XEInc0", // Inception
    "tt7286456": "https://www.youtube.com/embed/8hP9D6kZseM", // Joker
    "tt0816692": "https://www.youtube.com/embed/6hB3S9bIaco", // Interstellar
    "tt4154756": "https://www.youtube.com/embed/6ZfuNTqbHE8", // Avengers: Infinity War
    "tt4154796": "https://www.youtube.com/embed/6ZfuNTqbHE8", // Avengers: Endgame
    "tt1877830": "https://www.youtube.com/embed/mqqft2x_Aa4", // The Batman
    "tt0111161": "https://www.youtube.com/embed/6hB3S9bIaco", // The Shawshank Redemption
    "tt0468569": "https://www.youtube.com/embed/EXeTwQWrcwY", // The Dark Knight
    "tt0137523": "https://www.youtube.com/embed/SUXWAEX2jlg", // Fight Club
    "tt0109830": "https://www.youtube.com/embed/bLvqoHBptjg", // Forrest Gump
    "tt0110912": "https://www.youtube.com/embed/s7EdQ4FqbhY", // Pulp Fiction
    "tt0120737": "https://www.youtube.com/embed/1g0dhYtq4OU", // The Lord of the Rings: The Fellowship of the Ring
    "tt0133093": "https://www.youtube.com/embed/vKQi3bBA1y8", // The Matrix
    "tt0088763": "https://www.youtube.com/embed/2Gf9X0l5J1s", // Back to the Future
    "tt0112573": "https://www.youtube.com/embed/8hP9D6kZseM", // Braveheart
    
};

const MovieDetails = () => {
    // get the movie ID from the URL parameters
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState('');
    const [loadedId, setLoadedId] = useState(null);
    const loading = loadedId !== id;
    
    useEffect(() => {
        const controller = new AbortController();

        const fetchMovieDetails = async () => {
            try {
                const response = await axios.get(
                    `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`,
                    { signal: controller.signal }
                );
                if (controller.signal.aborted) return;

                if (response.data.Response === "True") {
                    setMovie({
                        ...response.data,
                        trailerUrl: trailerUrls[response.data.imdbID] || null,
                    });
                    setError('');
                } else {
                    setMovie(null);
                    setError('Movie not found.');
                }
            } catch {
                if (!controller.signal.aborted) {
                    setMovie(null);
                    setError('Failed to load movie details.');
                }
            } finally { 
                if (!controller.signal.aborted) {
                    setLoadedId(id);
                }
            }
        };

        fetchMovieDetails();

        return () => controller.abort();
    }, [id]);
    useEffect(() => {
        if (movie?.Title) {
            document.title = `${movie.Title} - Movie Details`;
        }
    }, [movie]);

    if (loading) {
        return (
            <div className="loader-container">
                <div className="loader">Loading...</div>
            </div>
        );
    }

    if (error) return <p className="error">{error}</p>

    if (!movie) return null;

    return (
    <div className="details-page">

        {/* Cinematic Hero Banner */}
        <section
            className="movie-hero"
            style={{
                backgroundImage: movie.Poster !== "N/A"
                    ? `linear-gradient(90deg, rgba(8,12,18,.96), rgba(8,12,18,.35)), url(${movie.Poster})`
                    : "linear-gradient(90deg, #080c12, #263449)"
            }}
        >
            <Link to="/" className="back-link">
                ← Back to movies
            </Link>

            <div className="hero-content">
                <span className="hero-label">NOW SHOWING</span>

                <h1>{movie.Title}</h1>

                <div className="hero-meta">
                    <span>{movie.Year}</span>
                    <span>{movie.Runtime}</span>
                    <span>{movie.Rated}</span>
                </div>

                <p>{movie.Plot}</p>

                <div className="hero-buttons">
                    <a href="#movie-trailer" className="watch-button">
                        ▶ Watch Trailer
                    </a>

                    <span className="hero-rating">
                        ★ {movie.imdbRating}/10 IMDb
                    </span>
                </div>
            </div>
        </section>

        {/* Movie Information */}
        <section className="movie-information">

            {/* Main Movie Details */}
            <div className="movie-main">

                <div className="movie-heading">
                    <img
                        src={movie.Poster !== "N/A"
                            ? movie.Poster
                            : "/no-poster.png"}
                        alt={movie.Title}
                    />

                    <div className="movie-summary">
                        <h2>{movie.Title}</h2>

                        <div className="genre-tags">
                            {movie.Genre.split(", ").map((genre, index) => (
                                <span key={index}>{genre}</span>
                            ))}
                        </div>

                        <p><strong>Director:</strong> {movie.Director}</p>
                        <p><strong>Released:</strong> {movie.Released}</p>
                        <p><strong>Runtime:</strong> {movie.Runtime}</p>

                        <p><strong>Language:</strong> {movie.Language}</p>
                    </div>
                </div>

                <div className="storyline">
                    <h3>STORYLINE</h3>
                    <p>{movie.Plot}</p>
                </div>

            </div>

            {/* Rating and Cast */}
            <aside className="movie-sidebar">

                <div className="rating-section">
                    <h3>IMDb RATING</h3>

                    <div className="rating-number">
                        ★ {movie.imdbRating}
                        <span>/10</span>
                    </div>

                    <p>IMDb Movie Rating</p>
                    <p>{movie.imdbVotes} votes</p>
                </div>

                <div className="cast-section">
                    <h3>CAST</h3>

                    {movie.Actors.split(",").map((actor, index) => (
                        <div className="cast-member" key={index}>
                            <div className="cast-avatar">
                                {actor.trim().charAt(0)}
                            </div>

                            <span>{actor.trim()}</span>
                        </div>
                    ))}
                </div>

            </aside>

            {/* Movie Facts */}
            <aside className="movie-facts">
                <h3>MOVIE INFORMATION</h3>

                <p><strong>Director</strong>{movie.Director}</p>
                <p><strong>Writer</strong>{movie.Writer}</p>
                <p><strong>Country</strong>{movie.Country}</p>
                <p><strong>Awards</strong>{movie.Awards}</p>
            </aside>

        </section>

        {/* Trailer */}
        {movie.trailerUrl && (
            <section className="trailer-section" id="movie-trailer">
                <h2>OFFICIAL TRAILER</h2>

                <div className="trailer-wrapper">
                    <iframe
                        src={movie.trailerUrl}
                        title={`${movie.Title} Trailer`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                    />
                </div>
            </section>
        )}

    </div>
);
};
export default MovieDetails;