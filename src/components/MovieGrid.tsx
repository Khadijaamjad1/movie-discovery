import MovieCard from "./MovieCard";
import type { Movie } from "../types/Movie";

interface Props {
  movies: Movie[];
}

function MovieGrid({ movies }: Props) {
  return (
    <div className="movie-grid">

      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
        />
      ))}

    </div>
  );
}

export default MovieGrid;