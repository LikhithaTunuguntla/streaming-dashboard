'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '../../types/movie';

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movie/${movie.id}`} className="min-w-[150px]">
      <Image
        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
        alt={movie.title}
        width={150}
        height={225}
        className="rounded-md"
      />
    </Link>
  );
}