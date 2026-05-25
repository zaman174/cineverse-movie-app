import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { motion } from "framer-motion";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const toggleFavorite = (movie) => {
    const updated = favorites.filter((fav) => fav.id !== movie.id);

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <motion.div
  className="home-page"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
      <section className="hero">
        <h1>Your Favorite Movies ❤️</h1>
        <p>Your saved collection of cinematic gems.</p>
      </section>

      {favorites.length > 0 ? (
        <div className="movies-grid">
          {favorites.map((movie) => (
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
          No favorites yet 💔
        </h2>
      )}
    </motion.div>
  );
}

export default Favorites;