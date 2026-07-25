import { useState } from "react";
import useFetch from "./hooks/useFetch";
import { popularMoviesURL, searchMoviesURL } from "./services/api";

import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

import type { Movie } from "./types/Movie";


function App() {

  const theme = useContext(ThemeContext);

  const [url, setUrl] = useState(popularMoviesURL());


  const {
    data,
    loading,
    error
  } = useFetch<{ results: Movie[] }>(url);


  if (!theme) return null;


  const movies = data?.results || [];


  function handleSearch(query: string) {

    if (query.trim() === "") {
      setUrl(popularMoviesURL());
    } else {
      setUrl(searchMoviesURL(query));
    }

  }


  return (
    <div className={theme.darkMode ? "app dark" : "app light"}>

      <header className="header">

        <h1>🎬 Movie Discovery</h1>

        <p>
          Discover popular movies and search your favourites.
        </p>

        <button onClick={theme.toggleTheme}>
          {theme.darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

      </header>


      <SearchBar onSearch={handleSearch} />


      {
        loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <MovieGrid movies={movies} />
        )
      }


    </div>
  );
}

export default App;