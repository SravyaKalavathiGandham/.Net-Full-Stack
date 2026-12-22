import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css'
})
export class ShowDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly showService = inject(ShowService);
  private readonly cdr = inject(ChangeDetectorRef);

  show: Show | null = null;
  isLoading = false;
  errorMessage = '';
  readonly placeholderImg = 'https://via.placeholder.com/300x420?text=No+Image';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.isLoading = true;
    this.showService.getShowById(id).subscribe({
      next: (data) => {
        this.show = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Unable to load show details. Please try again.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
