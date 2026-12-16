import { useState, useEffect } from "react"
import MovieCard from "./moviecards";
import "./movie.css"

const Actions = () => {

const ACTION_IDS = [
    "tt0468569", // The Dark Knight
    "tt2911666", // John Wick
    "tt4154796", // Avengers: Endgame
    "tt9376612", // Extraction 2
    "tt1745960", // Top Gun: Maverick
    "tt15360415", // Mad Max Furiosa
    "tt13345606", // Mission Impossible Dead Reckoning
    "tt4912910", // Mission Impossible Fallout
    "tt0848228", // The Avengers
    "tt2488496", // Star Wars Force Awakens
    "tt0371746", // Iron Man
    "tt1477834", // Aquaman
    "tt4154756", // Avengers Infinity War
    "tt0118694", // Before Sunrise
    
];

    const API_KEY = "85fb8aa";


        
        const [movies, setMovies] = useState([]);
        const [loading, setLoading] = useState(true);

        useEffect(() => {
            const fetchActionMovies = async () => {
            try {
                const results = await Promise.allSettled(
                ACTION_IDS.map((id) =>
                    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`).then((res) => res.json())
                )
                );

                const validMovies = results
                .filter((r) => r.status === "fulfilled" && r.value.Response === "True")
                .map((r) => r.value);

                setMovies(validMovies);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
            };

            fetchActionMovies();
        }, []);

        if (loading) {
            return (
            <div className="loader-container">
                <div className="loader">Loading movies...</div>
            </div>
            );
        }

        return (
            <div className="actions-page">
            <h2>🔥 Action Movies</h2>
            <div className="actions-grid">
                {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
                ))}
            </div>
            {movies.length === 0 && <p>No action movies found.</p>}
            </div>
    );
    }
export default Actions;
