import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Show, SearchResult, Episode } from '../models/show.model';

@Injectable({
  providedIn: 'root'
})
export class ShowService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.tvmaze.com';

  // Fetch all TV shows
  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.baseUrl}/shows?page=0`);
  }

  // Fetch individual show details
  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.baseUrl}/shows/${id}`);
  }

  // Search shows by name
  searchShows(name: string): Observable<Show[]> {
    return this.http
      .get<SearchResult[]>(`${this.baseUrl}/search/shows?q=${encodeURIComponent(name)}`)
      .pipe(map((results) => results.map((item) => item.show)));
  }

  // Fetch episodes of a show
  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(`${this.baseUrl}/shows/${id}/episodes`);
  }
}
