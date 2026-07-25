import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaStar, FaCalendarAlt, FaClock } from "react-icons/fa";

interface MovieDetailsType {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
  runtime: number;
}

const API_KEY = "f268343fbaf3a0424125fac73ee69105";
const BASE_URL = "https://api.themoviedb.org/3";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);

  useEffect(() => {
    async function getMovie() {
      const response = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
      );

      const data = await response.json();
      setMovie(data);
    }

    getMovie();
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="movie-details">
      <Link to="/" className="back-btn">
        <FaArrowLeft /> Back
      </Link>

      <div className="details-card">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="details-content">
          <h1>{movie.title}</h1>

          <p>
            <FaStar /> {movie.vote_average}
          </p>

          <p>
            <FaCalendarAlt /> {movie.release_date}
          </p>

          <p>
            <FaClock /> {movie.runtime} min
          </p>

          <h3>Overview</h3>

          <p>{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;