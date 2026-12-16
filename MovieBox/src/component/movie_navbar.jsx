import { Link } from "react-router-dom";
import "./movie_navbar.css";
import NavbarSearch from "./movie_navabar_search";

function Navbar() {
  return (
    <header className="navbar">
            <Link to="/" className="navbar__logo" aria-label="UniverseMovie home">
                <span>🪐UNIVERSE</span>Movies
            </Link>

            <nav className="navbar__links" aria-label="Main navigation">
                <Link to="/">Trending Movies</Link>
                <Link to="/actions">Actions</Link>
                <Link to="/cartoons">Cartoons</Link>
                <Link to="/romance">Romance</Link>
            </nav>
            

            <NavbarSearch />
    </header>
    );
}

export default Navbar;