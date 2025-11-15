'use client';
import { Movie } from '../../types/movie';
import MovieCard from './MovieCard';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <section className="my-8 px-4">
      <h2 className="text-xl font-semibold mb-2">{categoryTitle}</h2>
      <div className="flex overflow-x-scroll space-x-4 scrollbar-hide">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}