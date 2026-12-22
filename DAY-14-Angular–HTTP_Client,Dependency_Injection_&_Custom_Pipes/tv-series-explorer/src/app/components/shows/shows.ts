import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [CommonModule, FormsModule, ShowCard],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class Shows implements OnInit {
  private readonly showService = inject(ShowService);
  private readonly cdr = inject(ChangeDetectorRef);

  shows: Show[] = [];
  filteredShows: Show[] = [];

  searchQuery = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  languages: string[] = [];
  genres: string[] = [];
  statuses: string[] = [];

  isLoading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadAllShows();
  }

  loadAllShows(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.showService.getAllShows().subscribe({
      next: (data) => {
        this.shows = data;
        this.populateFilterOptions(data);
        this.applyFilters();
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Failed to load TV shows. Please try again later.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

    onSearch(): void {
    const query = this.searchQuery.trim();
    if (!query) {
      this.loadAllShows();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.showService.searchShows(query).subscribe({
      next: (data) => {
        this.shows = data;
        this.populateFilterOptions(data);
        this.applyFilters();
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Search failed. Please check your connection and try again.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';
    this.loadAllShows();
  }

  private populateFilterOptions(shows: Show[]): void {
    this.languages = Array.from(
      new Set(shows.map((s) => s.language).filter((l): l is string => !!l))
    ).sort();

    this.genres = Array.from(new Set(shows.flatMap((s) => s.genres))).sort();

    this.statuses = Array.from(
      new Set(shows.map((s) => s.status).filter((st): st is string => !!st))
    ).sort();
  }

  applyFilters(): void {
    this.filteredShows = this.shows.filter((show) => {
      const matchesLanguage =
        !this.selectedLanguage || show.language === this.selectedLanguage;

      const matchesGenre =
        !this.selectedGenre || show.genres.includes(this.selectedGenre);

      const matchesStatus =
        !this.selectedStatus || show.status === this.selectedStatus;

      const avg = show.rating?.average ?? 0;
      const matchesRating =
        !this.selectedRating ||
        (this.selectedRating === '9+' && avg >= 9) ||
        (this.selectedRating === '8+' && avg >= 8) ||
        (this.selectedRating === '6+' && avg >= 6) ||
        (this.selectedRating === 'below6' && show.rating?.average !== null && avg < 6);

      return matchesLanguage && matchesGenre && matchesStatus && matchesRating;
    });
  }
}
