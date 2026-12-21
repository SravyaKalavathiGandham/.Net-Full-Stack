export interface Movie {

  id: number;

  movieName: string;

  poster: string;

  language: string;

  genre: string;

  description: string;

  releaseDate: string;

  duration: number;

  ticketPrice: number;

  discountPercentage: number;

  rating: number;

  availableSeats: number;

  totalSeats: number;

  status: 'Now Showing' | 'Coming Soon' | 'Housefull';

  showTimings: string[];

}