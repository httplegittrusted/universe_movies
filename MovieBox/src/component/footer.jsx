import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>🪐<span>UNIVERSE</span>Movies</h2>
          <p>Your Universe of Unlimited Movies</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Trending Movies</Link></li>
            <li><Link to="/actions">Actions</Link></li>
            <li><Link to="/cartoons">Cartoons</Link></li>
            <li><Link to="/romance">Romance</Link></li>
          </ul>
        </nav>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons" aria-label="Social media">
            <span aria-label="Facebook">📘</span>
            <span aria-label="Instagram">📷</span>
            <span aria-label="YouTube">▶️</span>
            <span aria-label="X">𝕏</span>
          </div>
        </div>
      </div>
      <div className="booking-style-footer">
          <p className="company-line">
                UNIVERSEMovies is part of UNIVERSE Holdings Inc., the world leader in online entertainment and movie services.
            </p>
            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} UNIVERSEMovies. All Rights Reserved. Made with ❤️ for Movie Lovers</p>
            </div>
            <div className="family-brands">
                <span class="brand universemovies">UNIVERSE<span>Movies</span></span>
                <span class="brand universeseries">UNIVERSE<span>Series</span></span>
                <span class="brand kayamovies"><span class="k">KAYA</span><span class="m">MOVIES</span></span>
                <span class="brand universeplay">▶ UNIVERSEPlay</span>
                <span class="brand openshows"><span class="dot"></span> OpenShows</span>
            </div>
        </div>
    </footer>
  );
}

export default Footer;