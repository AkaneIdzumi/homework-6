import { BadRequestException, Injectable } from '@nestjs/common';

export type MovieInput = {
  title?: unknown;
  genre?: unknown;
};

export type Movie = {
  id: number;
  title: string;
  genre: string;
};

@Injectable()
export class MoviesService {
  private readonly movies: Movie[] = [];
  private nextId = 1;

  findAll() {
    return this.movies;
  }

  private requiredText(value: unknown, field: string): string {
    const text = typeof value === 'string' ? value.trim() : '';
    if (!text) {
      throw new BadRequestException(`Заполните поле «${field}».`);
    }
    return text;
  }

  create(body: MovieInput) {
    const title = this.requiredText(body?.title, 'Название фильма');
    const genre = this.requiredText(body?.genre, 'Жанр');
    const movie = { id: this.nextId++, title, genre };
    this.movies.push(movie);
    return movie;
  }
}
