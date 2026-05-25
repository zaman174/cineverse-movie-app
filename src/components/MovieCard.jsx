import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { memo } from "react";
import "../styles/moviecard.css";

function MovieCard({ movie, favorites, toggleFavorite }) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const isFavorite = favorites?.some((fav) => fav.id === movie.id);

  return (
    <motion.div
      className="movie-card-wrapper"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button
        className={`favorite-btn ${isFavorite ? "active" : ""}`}
        onClick={() => toggleFavorite(movie)}
      >
        ❤️
      </button>

      <Link to={`/movie/${movie.id}`} className="movie-link">
        <div className="movie-card">
          <div className="poster-wrapper">
            <img src={imageUrl} alt={movie.title} loading="lazy" />
          </div>

          <div className="movie-info">
            <h3>{movie.title}</h3>

            <div className="movie-meta">
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
              <span>{movie.release_date?.split("-")[0]}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default memo(MovieCard);