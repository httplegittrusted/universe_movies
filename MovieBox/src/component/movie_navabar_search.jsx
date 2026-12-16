import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./movie.css";

const API_KEY = "85fb8aa";

const NavbarSearch = () => {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        if (!query.trim()) {
            setMovies([]);
            setSearched(false);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            try {
                setLoading(true);

                const response = await axios.get(
                    `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`,
                    { signal: controller.signal }
                );

                if (controller.signal.aborted) return;

                if (response.data.Response === "True") {
                    setMovies(response.data.Search || []);
                } else {
                    setMovies([]);
                }

                setSearched(true);

            } catch (error) {
                if (!controller.signal.aborted) {
                    setMovies([]);
                    setSearched(true);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 400);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query]);

    const openMovie = (id) => {
        setQuery("");
        setMovies([]);
        setSearched(false);

        // Change this path if your MovieDetails route differs.
        navigate(`/movie/${id}`);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (movies.length > 0) {
            openMovie(movies[0].imdbID);
        }
    };

    return (
        <div className="navbar-search">

            <form onSubmit={handleSubmit}>
                <input
                    type="search"
                    placeholder="Search movies..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <button type="submit">
                    <span>⌕</span> Search
                </button>
            </form>

            {query.trim() !== "" && (
                <div className="search-dropdown">

                    {loading && (
                        <p className="search-message">
                            Searching movies...
                        </p>
                    )}

                    {!loading && movies.map((movie) => (
                        <div
                            className="search-result"
                            key={movie.imdbID}
                            onClick={() => openMovie(movie.imdbID)}
                        >
                            <img
                                src={
                                    movie.Poster !== "N/A"
                                        ? movie.Poster
                                        : "/no-poster.png"
                                }
                                alt={movie.Title}
                            />

                            <div className="search-result-info">
                                <h4>{movie.Title}</h4>
                                <p>
                                    {movie.Year} · {movie.Type}
                                </p>
                            </div>

                            <span className="search-arrow">
                                →
                            </span>
                        </div>
                    ))}

                    {!loading && searched && movies.length === 0 && (
                        <p className="search-message">
                            No movies found. Try another title.
                        </p>
                    )}

                </div>
            )}
        </div>
    );
};

export default NavbarSearch;