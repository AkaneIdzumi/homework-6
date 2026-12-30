import { useEffect, useState } from 'react';
import { Bookmark, Search } from 'lucide-react';
import MovieForm from './MovieForm';
import MovieList from './MovieList';
import type { Movie } from './types';

const api = '/api/movies';

function normalizeTitle(text: string) {
  return text.trim().toLowerCase().replaceAll('ё', 'е');
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  async function loadMovies(signal?: AbortSignal) {
    setStatus('loading');
    try {
      const response = await fetch(api, { signal });
      if (!response.ok) throw new Error();
      setMovies(await response.json());
      setStatus('ready');
    } catch {
      if (!signal?.aborted) setStatus('error');
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadMovies(controller.signal);
    return () => controller.abort();
  }, []);

  async function addMovie(title: string, genre: string) {
    const response = await fetch(api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, genre }),
    });
    if (!response.ok) throw new Error();
    const movie: Movie = await response.json();
    // После перезапуска NestJS нумерация снова начинается с 1.
    if (movies.some(item => item.id === movie.id)) {
      await loadMovies();
    } else {
      setMovies(current => [...current, movie]);
    }
    setQuery('');
  }

  const search = normalizeTitle(query);
  const filteredMovies = movies.filter(movie =>
    normalizeTitle(movie.title).includes(search)
  );

  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">
          <img src="/film.svg" alt="" />
          Кинополка
        </div>
        {status === 'ready' && (
          <span className="movie-count">
            <Bookmark size={18} aria-hidden="true" />
            В списке {movies.length}
          </span>
        )}
      </header>

      <main>
        <section className="hero">
          <h1>Хочу посмотреть</h1>
          <p>Сохраняйте фильмы, чтобы не забыть, что посмотреть вечером.</p>
        </section>

        <MovieForm onAdd={addMovie} disabled={status !== 'ready'} />

        <section className="collection">
          <div className="collection-header">
            <h2>Мои фильмы</h2>
            <label className="search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                aria-label="Поиск по названию"
                placeholder="Поиск по названию"
                value={query}
                onChange={event => setQuery(event.target.value)}
                disabled={status !== 'ready'}
              />
            </label>
          </div>
          <div aria-live="polite">
            {status === 'loading' && <div className="status"><p>Загружаем фильмы…</p></div>}
            {status === 'error' && (
              <div className="status">
                <p>Не удалось загрузить фильмы. Проверьте подключение к серверу.</p>
                <button className="retry" onClick={() => loadMovies()}>
                  Повторить загрузку
                </button>
              </div>
            )}
            {status === 'ready' && <MovieList movies={filteredMovies} searching={!!search} />}
          </div>
        </section>
      </main>
    </div>
  );
}
