import React, { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "./moviecards";
import "./movie.css";

const API_KEY = "85fb8aa";

const TRENDING_IDS = [

    "tt1375666",
    "tt7286456",
    "tt0816692",
    "tt1877830",
    "tt4154756",
    "tt0120737",
    "tt0133093",
    "tt0109830",
    "tt0110912",
    "tt0167260",
    "tt0111161",
    "tt0468569",
    "tt0137523",
    "tt0407887",
    "tt0993846",
    "tt0088763",
    "tt0112573",
    "tt0082971",
    "tt0068646",
    "tt0114369",
    "tt0234215",
    "tt1345836",
    "tt0118799",
    "tt0944947",
    "tt3896198",
    "tt2527338",
    "tt0482571",
];

const TrendingMovies = () => {
    
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchTrendingMovies = async () => {
        try {
            const uniqueIds = [...new Set(TRENDING_IDS)];

            const results = await Promise.allSettled(
            uniqueIds.map((id) =>
                axios.get("https://www.omdbapi.com/", {
                params: {
                    i: id,
                    apikey: API_KEY,
                },
                signal: controller.signal,
                })
            )
            );

            if (controller.signal.aborted) return;

            const validMovies = results
            .filter((result) => result.status === "fulfilled")
            .map((result) => result.value.data)
            .filter((movie) => movie.Response === "True");

            setMovies(validMovies);

            if (validMovies.length === 0) {
            const rejectedRequests = results.filter(
                (result) => result.status === "rejected"
            );
            const apiError = results.find(
                (result) =>
                    result.status === "fulfilled" &&
                    result.value.data.Response === "False" &&
                    result.value.data.Error
            )?.value.data.Error;

            setError(
                apiError ||
                    (rejectedRequests.length === results.length
                        ? "Unable to reach the movie service. Please check your internet connection."
                        : "No movies found.")
            );
            } else {
                setError("");
            }
        } catch (err) {
            if (axios.isCancel(err)) return;

            console.error("Error fetching trending movies:", err);
            setError("Failed to load movies. Please try again.");
        } finally {
            if (!controller.signal.aborted) {
            setLoading(false);
            }
        }
        };

        fetchTrendingMovies();

        return () => {
        controller.abort();
        };
    }, []);

    if (loading) {
        return (
        <div className="loader-container">
            <div className="loader">Loading movies...</div>
        </div>
        );
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    return (
        <div className="movie-list">
            <h2>🔥 Trending Movies</h2>

            <div className="movie-grid">
                {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
                ))}
            </div>
        </div>
    );
    };
    export default TrendingMovies;