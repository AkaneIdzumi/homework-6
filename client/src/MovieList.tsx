import { Film } from 'lucide-react';
import type { Movie } from './types';

type Props = {
  movies: Movie[];
  searching: boolean;
};

export default function MovieList({ movies, searching }: Props) {
  if (movies.length === 0) {
    return (
      <div className="status">
        <p>{searching ? 'Ничего не найдено. Измените запрос.' : 'Список пуст. Добавьте первый фильм.'}</p>
      </div>
    );
  }

  return (
    <ul className="movie-list">
      {movies.map(movie => (
        <li className="movie-row" key={movie.id}>
          <span className="movie-icon"><Film size={20} aria-hidden="true" /></span>
          <span className="movie-title">{movie.title}</span>
          <span className="genre">{movie.genre}</span>
        </li>
      ))}
    </ul>
  );
}
