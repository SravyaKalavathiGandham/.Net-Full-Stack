import { Movie } from '../models/movie.model';

export const MOVIES: Movie[] = [

  // ================= TELUGU MOVIES =================

  {
    id: 101,
    movieName: 'Pushpa 2: The Rule',
    poster: 'https://wallpaperaccess.com/full/9557465.jpg',
    language: 'Telugu',
    genre: 'Action',
    description: 'Pushpa Raj continues his journey of power and ambition while facing new challenges and powerful enemies.',
    releaseDate: '2024-12-05',
    duration: 200,
    ticketPrice: 250,
    discountPercentage: 0.20,
    rating: 8.2,
    availableSeats: 80,
    totalSeats: 100,
    status: 'Now Showing',
    showTimings: ['09:30 AM', '01:30 PM', '05:30 PM', '09:30 PM']
  },

  {
    id: 102,
    movieName: 'RRR',
    poster: 'https://m.media-amazon.com/images/I/61s1GEAAi8L._AC_.jpg',
    language: 'Telugu',
    genre: 'Action Drama',
    description: 'Two legendary revolutionaries embark on an extraordinary journey of friendship, courage and freedom during British rule.',
    releaseDate: '2022-03-25',
    duration: 187,
    ticketPrice: 280,
    discountPercentage: 0.15,
    rating: 8.0,
    availableSeats: 65,
    totalSeats: 100,
    status: 'Now Showing',
    showTimings: ['10:00 AM', '02:00 PM', '06:00 PM']
  },

  {
    id: 103,
    movieName: 'Baahubali 2: The Conclusion',
    poster: 'https://tse2.mm.bing.net/th/id/OIP.e0WLWqCIQSrRQvoRwnLpJwHaK-?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    language: 'Telugu',
    genre: 'Action Fantasy',
    description: 'Amarendra Baahubali faces betrayal and a battle for the kingdom of Mahishmati in this epic conclusion.',
    releaseDate: '2017-04-28',
    duration: 167,
    ticketPrice: 300,
    discountPercentage: 0.10,
    rating: 8.2,
    availableSeats: 0,
    totalSeats: 100,
    status: 'Housefull',
    showTimings: ['11:00 AM', '03:00 PM', '07:00 PM']
  },

  // ================= TAMIL MOVIES =================

  {
    id: 104,
    movieName: 'Leo',
    poster: 'https://wallpapercave.com/wp/wp13918448.jpg',
    language: 'Tamil',
    genre: 'Action Thriller',
    description: 'A quiet cafe owner gets caught in a dangerous situation when people from his mysterious past return.',
    releaseDate: '2023-10-19',
    duration: 164,
    ticketPrice: 220,
    discountPercentage: 0.15,
    rating: 7.5,
    availableSeats: 55,
    totalSeats: 100,
    status: 'Now Showing',
    showTimings: ['10:00 AM', '02:00 PM', '06:00 PM']
  },

  {
    id: 105,
    movieName: 'Vikram',
    poster: '/posters/vikram.jpg',
    language: 'Tamil',
    genre: 'Action Thriller',
    description: 'A special agent investigates a series of mysterious murders connected to a dangerous criminal network.',
    releaseDate: '2022-06-03',
    duration: 174,
    ticketPrice: 250,
    discountPercentage: 0.10,
    rating: 8.3,
    availableSeats: 75,
    totalSeats: 100,
    status: 'Coming Soon',
    showTimings: ['11:00 AM', '03:00 PM', '07:00 PM']
  },

  {
    id: 106,
    movieName: 'Jailer',
    poster: '/posters/jailer.jpg',
    language: 'Tamil',
    genre: 'Action Comedy',
    description: 'A retired jailer sets out on a mission to rescue his kidnapped son while confronting a dangerous criminal gang.',
    releaseDate: '2023-08-10',
    duration: 168,
    ticketPrice: 230,
    discountPercentage: 0.20,
    rating: 7.8,
    availableSeats: 0,
    totalSeats: 100,
    status: 'Housefull',
    showTimings: ['10:30 AM', '02:30 PM', '06:30 PM']
  },

  // ================= HINDI MOVIES =================

  {
    id: 107,
    movieName: 'Jawan',
    poster: '/posters/jawan.webp',
    language: 'Hindi',
    genre: 'Action Thriller',
    description: 'A mysterious vigilante takes on corruption and injustice while revealing his extraordinary past.',
    releaseDate: '2023-09-07',
    duration: 169,
    ticketPrice: 280,
    discountPercentage: 0.15,
    rating: 7.5,
    availableSeats: 90,
    totalSeats: 100,
    status: 'Now Showing',
    showTimings: ['09:00 AM', '01:00 PM', '05:00 PM']
  },

  {
    id: 108,
    movieName: '3 Idiots',
    poster: 'https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg',
    language: 'Hindi',
    genre: 'Comedy Drama',
    description: 'Three engineering students navigate friendship, college life and the pressure of academic expectations.',
    releaseDate: '2009-12-25',
    duration: 170,
    ticketPrice: 200,
    discountPercentage: 0.25,
    rating: 8.4,
    availableSeats: 60,
    totalSeats: 100,
    status: 'Coming Soon',
    showTimings: ['10:00 AM', '02:00 PM', '06:00 PM']
  },

  {
    id: 109,
    movieName: 'Dangal',
    poster: '/posters/dangal.jpg',
    language: 'Hindi',
    genre: 'Sports Drama',
    description: 'A former wrestler trains his daughters to become international wrestling champions against all odds.',
    releaseDate: '2016-12-23',
    duration: 161,
    ticketPrice: 240,
    discountPercentage: 0.10,
    rating: 8.3,
    availableSeats: 0,
    totalSeats: 100,
    status: 'Housefull',
    showTimings: ['11:00 AM', '03:00 PM', '07:00 PM']
  },

  // ================= ENGLISH MOVIES =================

  {
    id: 110,
    movieName: 'Interstellar',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    language: 'English',
    genre: 'Science Fiction',
    description: 'A team of explorers travels beyond the galaxy in search of a new home for humanity. An emotional journey through space and time.',
    releaseDate: '2014-11-07',
    duration: 169,
    ticketPrice: 300,
    discountPercentage: 0.15,
    rating: 8.7,
    availableSeats: 45,
    totalSeats: 100,
    status: 'Now Showing',
    showTimings: ['10:00 AM', '02:00 PM', '06:00 PM', '09:30 PM']
  },

  {
    id: 111,
    movieName: 'Avengers: Endgame',
    poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    language: 'English',
    genre: 'Action Adventure',
    description: 'The remaining Avengers unite for one final mission to restore balance to the universe after devastating events.',
    releaseDate: '2019-04-26',
    duration: 181,
    ticketPrice: 350,
    discountPercentage: 0.10,
    rating: 8.4,
    availableSeats: 0,
    totalSeats: 100,
    status: 'Housefull',
    showTimings: ['11:00 AM', '03:00 PM', '07:00 PM']
  },

  {
    id: 112,
    movieName: 'Titanic',
    poster: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
    language: 'English',
    genre: 'Romance Drama',
    description: 'A young couple from different social backgrounds fall in love aboard the legendary RMS Titanic.',
    releaseDate: '1997-12-19',
    duration: 194,
    ticketPrice: 250,
    discountPercentage: 0.20,
    rating: 7.9,
    availableSeats: 70,
    totalSeats: 100,
    status: 'Now Showing',
    showTimings: ['10:30 AM', '02:30 PM', '06:30 PM']
  }

];