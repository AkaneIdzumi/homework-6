import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';

const genres = [
  'Драма', 'Комедия', 'Фантастика', 'Мультфильм', 'Боевик',
  'Детектив', 'Триллер', 'Приключения', 'Мелодрама', 'Ужасы', 'Другое',
];

type Props = {
  onAdd: (title: string, genre: string) => Promise<void>;
  disabled: boolean;
};

export default function MovieForm({ onAdd, disabled }: Props) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState(genres[0]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setError('Введите название фильма.');
      return;
    }
    setError('');
    setSaving(true);
    try {
      await onAdd(title.trim(), genre);
      setTitle('');
      setGenre(genres[0]);
    } catch {
      setError('Не удалось добавить фильм. Проверьте подключение к серверу и повторите попытку.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <label className="title-field">
        <span>Название фильма</span>
        <input
          placeholder="Например, Интерстеллар"
          value={title}
          disabled={disabled || saving}
          onChange={event => {
            setTitle(event.target.value);
            setError('');
          }}
        />
      </label>
      <label className="genre-field">
        <span>Жанр</span>
        <select
          value={genre}
          disabled={disabled || saving}
          onChange={event => setGenre(event.target.value)}
        >
          {genres.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <button className="add-button" type="submit" disabled={disabled || saving}>
        <Plus size={20} aria-hidden="true" />
        {saving ? 'Добавляем…' : 'Добавить'}
      </button>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
