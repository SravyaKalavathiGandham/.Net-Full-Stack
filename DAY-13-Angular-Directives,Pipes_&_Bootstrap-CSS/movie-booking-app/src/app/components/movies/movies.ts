import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Movie } from '../../models/movie.model';
import { MOVIES } from '../../data/movies';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  imports: [
    CommonModule,
    FormsModule,
    MovieCard
  ],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  // Store all movie records
  movies: Movie[] = MOVIES;

  // Selected language filter
  selectedLanguage: string = 'All';

  // Selected status filter
  selectedStatus: string = 'All';

  // Available languages
  languages: string[] = [
    'English',
    'Hindi',
    'Telugu',
    'Tamil'
  ];

  // Available movie statuses
  statuses: string[] = [
    'Now Showing',
    'Coming Soon',
    'Housefull'
  ];

  // Filter movies based on language and status
  get filteredMovies(): Movie[] {

    return this.movies.filter(movie => {

      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;

    });

  }

  // Book movie ticket
  bookTicket(movieId: number): void {

    const movie = this.movies.find(
      item => item.id === movieId
    );

    if (!movie) {
      return;
    }

    if (
      movie.availableSeats > 0 &&
      movie.status === 'Now Showing'
    ) {

      movie.availableSeats--;

      // Update status when all seats are booked
      if (movie.availableSeats === 0) {

        movie.status = 'Housefull';

      }

      alert(
        `Ticket booked successfully for ${movie.movieName}!`
      );

    }

  }

  // Reset all filters
  resetFilters(): void {

    this.selectedLanguage = 'All';

    this.selectedStatus = 'All';

  }

}