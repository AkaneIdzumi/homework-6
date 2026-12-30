import { Body, Controller, Get, Post } from '@nestjs/common';
import { MoviesService } from './movies.service';
import type { MovieInput } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  findAll() {
    return this.moviesService.findAll();
  }

  @Post()
  create(@Body() body: MovieInput) {
    return this.moviesService.create(body);
  }
}
