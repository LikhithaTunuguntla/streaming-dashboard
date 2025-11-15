import { fetchPopularMovies } from '../lib/tmdb';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';

export default async function HomePage() {
  const data = await fetchPopularMovies();
  const movies = data.results;

  return (
    <>
      <HeroBanner movie={movies[0]} />
      <MovieRow movies={movies.slice(1)} categoryTitle="Popular Movies" />
    </>
  );
}