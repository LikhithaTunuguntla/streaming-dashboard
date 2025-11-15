'use client';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-black text-white p-4 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="text-xl font-bold">StreamClone</Link>
        <nav className="space-x-4">
          <Link href="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}