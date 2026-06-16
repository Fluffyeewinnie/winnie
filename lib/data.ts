import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface Movie {
  title: string;
  director: { name: string; region: string };
  year: number;
  genre: string[];
  rating: number;
  duration: number;
  region: string[];
  summary: string;
}

export interface MovieData {
  movies: Movie[];
}

let cached: MovieData | null = null;

export function getMovies(): MovieData {
  if (cached) return cached;
  const raw = readFileSync(
    join(process.cwd(), "lib/movies.json"),
    "utf-8",
  );
  cached = JSON.parse(raw) as MovieData;
  return cached;
}

export function searchMovies(query: string): Movie[] {
  const { movies } = getMovies();
  if (!query.trim()) return movies;
  const q = query.toLowerCase();
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.name.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q)),
  );
}

export function getMovieById(id: string): Movie | null {
  const { movies } = getMovies();
  const idx = parseInt(id, 10);
  if (isNaN(idx) || idx < 0 || idx >= movies.length) return null;
  return movies[idx];
}
