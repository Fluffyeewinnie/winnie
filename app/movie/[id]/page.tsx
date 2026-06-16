import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieById, getMovies } from "@/lib/data";

export async function generateStaticParams() {
  return getMovies().movies.map((_, i) => ({ id: String(i) }));
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = getMovieById(id);

  if (!movie) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        返回列表
      </Link>

      <article>
        <header className="mb-8">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-bold tracking-tight">
              {movie.title}
            </h1>
            <span className="shrink-0 rounded-md bg-[var(--accent)] px-3 py-1 text-lg font-semibold text-white">
              {movie.rating}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--muted)]">
            <span>{movie.year}</span>
            <span className="text-[var(--border)]">/</span>
            <span>{movie.director.name}</span>
            <span className="text-[var(--border)]">/</span>
            <span>{movie.duration} 分钟</span>
            <span className="text-[var(--border)]">/</span>
            <span>{movie.region.join(" / ")}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {movie.genre.map((g) => (
              <span
                key={g}
                className="rounded-full border border-[var(--border)] px-3 py-0.5 text-sm text-[var(--muted)]"
              >
                {g}
              </span>
            ))}
          </div>
        </header>

        <div className="border-t border-[var(--border)] pt-8">
          <h2 className="mb-3 text-sm font-medium uppercase tracking-widest text-[var(--muted)]">
            剧情简介
          </h2>
          <p className="leading-relaxed text-[var(--foreground)]">
            {movie.summary}
          </p>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-8">
          <h2 className="mb-3 text-sm font-medium uppercase tracking-widest text-[var(--muted)]">
            影片信息
          </h2>
          <dl className="space-y-2 text-sm">
            <div className="flex">
              <dt className="w-24 shrink-0 text-[var(--muted)]">导演</dt>
              <dd>
                {movie.director.name}（{movie.director.region}）
              </dd>
            </div>
            <div className="flex">
              <dt className="w-24 shrink-0 text-[var(--muted)]">年份</dt>
              <dd>{movie.year}</dd>
            </div>
            <div className="flex">
              <dt className="w-24 shrink-0 text-[var(--muted)]">片长</dt>
              <dd>{movie.duration} 分钟</dd>
            </div>
            <div className="flex">
              <dt className="w-24 shrink-0 text-[var(--muted)]">地区</dt>
              <dd>{movie.region.join(" / ")}</dd>
            </div>
            <div className="flex">
              <dt className="w-24 shrink-0 text-[var(--muted)]">类型</dt>
              <dd>{movie.genre.join(" / ")}</dd>
            </div>
            <div className="flex">
              <dt className="w-24 shrink-0 text-[var(--muted)]">评分</dt>
              <dd>{movie.rating}</dd>
            </div>
          </dl>
        </div>
      </article>
    </div>
  );
}
