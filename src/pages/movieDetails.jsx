import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { fetchMovieDetails, fetchMovieTrailer } from "../services/api";
import Loader from "../components/Loader";
import TrailerModal from "../components/TrailerModal";
import "../styles/details.css";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const loadMovie = async () => {
      const data = await fetchMovieDetails(id);
      setMovie(data);
    };

    loadMovie();
  }, [id]);

  const handleTrailer = async () => {
    const key = await fetchMovieTrailer(id);

    if (key) {
      setTrailerKey(key);
      setShowTrailer(true);
    } else {
      alert("Trailer not available 😢");
    }
  };

  if (!movie) return <Loader />;

  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
  const backdropUrl = `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`;

  return (
    <>
      <motion.div
        className="details-page"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          backgroundImage: `linear-gradient(
            rgba(10,10,20,0.85),
            rgba(10,10,20,0.95)
          ), url(${backdropUrl})`,
        }}
      >
        <div className="details-container">
          <img src={posterUrl} alt={movie.title} />

          <div className="details-content">
            <h1>{movie.title}</h1>

            <div className="details-meta">
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
              <span>{movie.release_date}</span>
              <span>{movie.runtime} mins</span>
            </div>

            <p className="overview">{movie.overview}</p>

            <div className="genres">
              {movie.genres?.map((genre) => (
                <span key={genre.id}>{genre.name}</span>
              ))}
            </div>

            <button className="trailer-btn" onClick={handleTrailer}>
              ▶ Watch Trailer
            </button>
          </div>
        </div>
      </motion.div>

      {showTrailer && (
        <TrailerModal
          trailerKey={trailerKey}
          closeModal={() => setShowTrailer(false)}
        />
      )}
    </>
  );
}

export default MovieDetails;