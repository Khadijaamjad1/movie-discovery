import { useEffect, useState } from "react";
import { fetchMovies, fetchPopularMovies } from "./services/api";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import type { Movie } from "./types/Movie";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const results = await fetchPopularMovies();
        setMovies(results);
      } catch (err) {
        setError("Failed to load popular movies.");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const searchMovies = async (query: string) => {
    try {
      setLoading(true);
      setError("");

      const results = await fetchMovies(query);

      if (results.length === 0) {
        setError("No movies found.");
      }

      setMovies(results);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <>
  <header className="header">
  <h1>🎬 Movie Discovery</h1>

  <p>
    Discover trending and popular movies.
  </p>
</header>
</>


      <SearchBar onSearch={searchMovies} />

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <MovieGrid movies={movies} />
      )}
    </div>
  );
}

export default App;