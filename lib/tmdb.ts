import { MovieApiResponse, Movie } from '../types/movie';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

export async function fetchPopularMovies(): Promise<MovieApiResponse> {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error('Failed to fetch movies');
  return res.json();
}

export async function fetchMovieById(id: string): Promise<Movie | null> {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  return res.json();
}