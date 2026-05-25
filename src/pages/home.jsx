import { useEffect, useState } from "react";
import { fetchPopularMovies, searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import { motion } from "framer-motion";

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    loadPopularMovies();
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const loadPopularMovies = async () => {
    setLoading(true);
    const data = await fetchPopularMovies();
    setMovies(data);
    setLoading(false);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!searchTerm.trim()) {
      loadPopularMovies();
      return;
    }

    const data = await searchMovies(searchTerm);
    setMovies(data);
    setLoading(false);
  };

  const toggleFavorite = (movie) => {
    const exists = favorites.find((fav) => fav.id === movie.id);

    if (exists) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <motion.div
  className="home-page"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
<motion.section
  className="hero"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
        <h1>Discover Your Next Favorite Movie</h1>
        <p>
          Search trending blockbusters, timeless classics, and hidden gems.
        </p>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          handleSearch={handleSearch}
        />
      </motion.section>

      {loading ? (
        <Loader />
      ) : movies.length > 0 ? (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <h2 style={{ textAlign: "center", marginTop: "40px" }}>
          No movies found 🎬
        </h2>
      )}
    </motion.div>
  );
}

export default Home;