import { Link } from "react-router-dom";
import { FaStar, FaCalendarAlt } from "react-icons/fa";
import type { Movie } from "../types/Movie";

interface Props {
  movie: Movie;
}

function MovieCard({ movie }: Props) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-link">
      <div className="movie-card">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="movie-info">
          <h2>{movie.title}</h2>

          <div className="movie-meta">
            <span>
              <FaStar /> {movie.vote_average.toFixed(1)}
            </span>

            <span>
              <FaCalendarAlt />{" "}
              {movie.release_date.split("-")[0]}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;