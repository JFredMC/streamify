export interface Episode {
  id: string;
  title: string;
  number: number;
  duration: number;           // Cambiado a number (minutos)
  thumbnailUrl: string;
  description?: string;
  videoUrl?: string;
  isFree?: boolean;
}

export interface Season {
  id: string;
  number: number;             // Ej: 1, 2, 3...
  title: string;
  description?: string;
  episodes: Episode[];
}

export interface Serie {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  bannerUrl: string;
  posterUrl: string;
  trailerUrl: string;
  rating: number;
  year: number;
  genres: string[];
  seasons: Season[];           // ← Cambiado de number a Season[]
  isNew?: boolean;
  isTrending?: boolean;
  totalEpisodes?: number;
}