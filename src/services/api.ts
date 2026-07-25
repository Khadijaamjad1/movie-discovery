const API_KEY = "f268343fbaf3a0424125fac73ee69105";
const BASE_URL = "https://api.themoviedb.org/3";


export function popularMoviesURL() {
  return `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
}


export function searchMoviesURL(query:string) {
  return `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`;
}