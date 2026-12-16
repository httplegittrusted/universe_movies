import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './component/movie_navbar';
import TrendingMovies from './component/movie';
import Actions from './component/action';
import Cartoons from './component/cartoons';
import Romance from './component/romance';
import MovieDetails from './component/movieDetails';
import Footer from './component/footer';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<TrendingMovies />} />
        <Route path="/actions" element={<Actions />} />
        <Route path="/cartoons" element={<Cartoons />} />
        <Route path="/romance" element={<Romance />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App
