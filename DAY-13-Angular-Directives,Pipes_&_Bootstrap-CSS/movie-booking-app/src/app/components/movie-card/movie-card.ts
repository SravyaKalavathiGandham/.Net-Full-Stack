import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie.model';
import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';
import { DiscountPricePipe } from '../../pipes/discount-price';

@Component({
  selector: 'app-movie-card',
  imports: [
    CommonModule,
    MovieHighlight,
    TrendingMovie,
    DiscountPricePipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {

  @Input() movie!: Movie;

  @Output() bookTicket = new EventEmitter<number>();

  onBookTicket(): void {

    this.bookTicket.emit(this.movie.id);

  }

}