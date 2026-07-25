const API_KEY = "f268343fbaf3a0424125fac73ee69105";
const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchMovies(query: string) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.status_message || "Failed to search movies");
  }

  return data.results;
}

export async function fetchPopularMovies() {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );

  const data = await response.json();

  console.log("Popular Movies Response:", data);

  if (!response.ok) {
    throw new Error(data.status_message || "Failed to load popular movies");
  }

  return data.results;
}