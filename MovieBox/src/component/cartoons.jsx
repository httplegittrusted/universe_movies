import { useState, useEffect } from "react"
import MovieCard from "./moviecards";
import "./movie.css"

const CARTOON_IDS = [
    "tt0110357", // The Lion King
    "tt2948356", // Zootopia
    "tt0382932", // Ratatouille
    "tt0441773", // Kung Fu Panda
    "tt0114709", // Toy Story
    "tt0126029", // Shrek
    "tt0910970", // WALL-E
    "tt2380307", // Coco
    "tt1049413", // Up
    "tt0120363", // Toy Story 2
    "tt0435761", // Toy Story 3
    "tt1979376", // Toy Story 4
    "tt0103639", // Aladdin
    "tt0145487", // Spider-Man
    "tt4633694", // Spider-Man: Into the Spider-Verse
    "tt0101414", // Beauty and the Beast
];

const API_KEY = "85fb8aa";

function Cartoons() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCartoons = async () => {
        try {
            const results = await Promise.allSettled(
            CARTOON_IDS.map((id) =>
                fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`).then((res) => res.json())
            )
            );

            const valid = results
            .filter((r) => r.status === "fulfilled" && r.value.Response === "True")
            .map((r) => r.value);

            // Remove duplicates
            const unique = [...new Map(valid.map(m => [m.imdbID, m])).values()];
            setMovies(unique);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
        };

        fetchCartoons();
    }, []);

    if (loading) {
        return (
        <div className="loader-container">
            <div className="loader">Loading movies...</div>
        </div>
        );
    }

    return (
        <div className="cartoons-page">
        <h2>🎨 Cartoon Movies</h2>
        <div className="cartoons-grid">
            {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
            ))}
        </div>
        {movies.length === 0 && <p>No cartoon movies found.</p>}
        </div>
    );
}

export default Cartoons;