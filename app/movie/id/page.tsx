import { fetchMovieById } from '../../../lib/tmdb';
import { notFound } from 'next/navigation';

export default async function MovieDetail({ params }: { params: { id: string } }) {
  const movie = await fetchMovieById(params.id);
  if (!movie) return notFound();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p className="mt-4">{movie.overview}</p>
      <p className="mt-2 text-sm text-gray-400">Release Date: {movie.release_date}</p>
    </div>
  );
}