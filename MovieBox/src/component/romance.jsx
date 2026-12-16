import { useState, useEffect } from "react"
import "./movie.css"

const API_KEY = "85fb8aa";
const ROMANCE_IDS = [
    "tt0332280", // The Notebook
    "tt0120338", // Titanic
    "tt0281358", // A Walk to Remember
    "tt0314331", // Love Actually
    "tt3783958", // La La Land
    "tt0109830", // Forrest Gump
    "tt1041829", // The Proposal
    "tt2194499", // About Time
    "tt2582846", // The Fault in Our Stars
    "tt2674426", // Me Before You
    "tt1045658", // Silver Linings Playbook
    "tt0356470", // A Cinderella Story
    "tt0147800", // 10 Things I Hate About You
    "tt0816692", // Interstellar
    "tt0116695", // Jerry Maguire
    "tt0112579", // The Bridges of Madison County
    "tt0414387", // Pride & Prejudice
    "tt0116209", // The English Patient
    "tt0118694", // Before Sunrise
    "tt0112471", // Before Sunset
    "tt0112472", // Before Midnight
];

function Romance() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isCurrent = true;

        const fetchMovies = async () => {
            try {
                const results = await Promise.allSettled(
                    ROMANCE_IDS.map(async (id) => {
                        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
                        return response.json();
                    })
                );
                const validMovies = results
                    .filter((result) => result.status === "fulfilled" && result.value.Response === "True")
                    .map((result) => result.value);

                if (isCurrent) setMovies(validMovies);
            } catch (error) {
                console.error("Failed to fetch romance movies:", error);
            } finally {
                if (isCurrent) setLoading(false);
            }
        };

        fetchMovies();

        return () => {
            isCurrent = false;
        };
    }, []);

    if (loading) {
            return (
            <div className="loader-container">
                <div className="loader">Loading movies...</div>
            </div>
            );
        }

    return (
        <div className="romance-page">
        <h2>💖 Romance Movies</h2>
        <div className="romance-grid">
            {movies.map(m => (
            <div key={m.imdbID} className="movie-card">
                <img src={m.Poster !== "N/A" ? m.Poster : "/placeholder.png"} alt={m.Title} />
                <h4>{m.Title}</h4>
                <p>Year: {m.Year}</p>
                <p>IMDb: ⭐ {m.imdbRating}</p>
            </div>
            ))}
        </div>
        {movies.length === 0 && <p>No romance movies found.</p>}
        </div>
    );
}

export default Romance;