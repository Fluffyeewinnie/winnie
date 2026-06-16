import Link from "next/link";
import { searchMovies, getMovies } from "@/lib/data";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const movies = q ? searchMovies(q) : getMovies().movies;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-14">
        <h1 className="text-4xl font-bold tracking-tight">经典电影</h1>
        <p className="mt-2 text-[var(--muted)]">
          {movies.length} 部值得一看的经典作品
        </p>
      </header>

      <form className="mb-12" role="search">
        <div className="relative max-w-md">
          <input
            name="q"
            defaultValue={q}
            placeholder="搜索片名、导演或类型…"
            className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--foreground)]"
          />
        </div>
      </form>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie, i) => (
          <Link
            key={i}
            href={`/movie/${i}`}
            className="group rounded-lg border border-[var(--border)] bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold leading-snug transition-colors group-hover:text-[var(--accent)]">
                {movie.title}
              </h2>
              <span className="shrink-0 rounded-md bg-[var(--accent)] px-2 py-0.5 text-sm font-medium text-white">
                {movie.rating}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm text-[var(--muted)]">
              <span>{movie.year}</span>
              <span className="text-[var(--border)]">/</span>
              <span>{movie.director.name}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                >
                  {g}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {movies.length === 0 && (
        <p className="mt-20 text-center text-[var(--muted)]">
          没有找到匹配的电影
        </p>
      )}
    </div>
  );
}
