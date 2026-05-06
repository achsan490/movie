export interface CastMember {
    id: number;
    name: string;
    character: string;
    profileUrl: string | null;
}

export interface Movie {
    id: string;
    tmdbId?: number; // TMDB movie ID for API calls
    title: string;
    description: string;
    longDescription?: string;
    rating: number;
    year: number;
    duration: number; // in minutes
    genres: string[];
    posterUrl: string;
    backdropUrl: string;
    trailerUrl: string;
    videoUrl: string;
    cast?: string[];
    fullCast?: CastMember[];
    director?: string;
    trending?: boolean;
    popular?: boolean;
}

export interface Category {
    id: string;
    name: string;
    movies: Movie[];
}

export interface WatchlistItem {
    movieId: string;
    addedAt: number;
}

export interface WatchHistory {
    movieId: string;
    watchedAt: number;
    progress: number; // percentage watched
}

export interface UserPreferences {
    watchlist: WatchlistItem[];
    watchHistory: WatchHistory[];
    favoriteGenres: string[];
}

export interface VideoPlayerState {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    volume: number;
    isMuted: boolean;
    isFullscreen: boolean;
    playbackRate: number;
    showControls: boolean;
}
