import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Episode } from '../../models/show.model';
import { ShowService } from '../../services/show';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RuntimeFormatPipe, ShortDescriptionPipe],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class Episodes implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly showService = inject(ShowService);
  private readonly cdr = inject(ChangeDetectorRef);

  showId = 0;
  episodes: Episode[] = [];
  filteredEpisodes: Episode[] = [];
  seasons: number[] = [];
  selectedSeason = '';

  isLoading = false;
  errorMessage = '';
  readonly placeholderImg = 'https://via.placeholder.com/320x180?text=No+Episode+Image';

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));
    if (!this.showId) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.isLoading = true;
    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: (data) => {
        this.episodes = data;
        this.seasons = Array.from(new Set(data.map((ep) => ep.season))).sort((a, b) => a - b);
        this.filteredEpisodes = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Failed to load episodes. Please try again.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filterBySeason(): void {
    if (!this.selectedSeason) {
      this.filteredEpisodes = this.episodes;
      return;
    }
    const seasonNum = Number(this.selectedSeason);
    this.filteredEpisodes = this.episodes.filter((ep) => ep.season === seasonNum);
  }
}
