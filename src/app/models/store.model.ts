import { User } from "./user.model";

export interface WatchProgress {
  episodeId: string;
  seriesId: string;
  progress: number;        // 0 a 100
  lastWatched: Date;
  completed: boolean;
}

export interface WatchlistItem {
  seriesId: string;
  addedAt: Date;
}

export interface AppState {
  user: User | null;
  watchProgress: WatchProgress[];
  watchlist: WatchlistItem[];
  isLoading: boolean;
}
