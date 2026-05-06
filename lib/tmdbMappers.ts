// Utility functions to convert TMDB data to app Movie type
import { Movie } from '@/types';
import {
    TMDBMovie,
    TMDBMovieDetails,
    TMDBCast,
    TMDBCrew,
    TMDBVideo,
    TMDB_GENRES,
    getImageUrl,
    getYouTubeEmbedUrl,
    findTrailer,
    getDirector,
} from './tmdb';

/**
 * Convert TMDB movie to app Movie type
 */
export function tmdbToMovie(tmdbMovie: TMDBMovie, videos?: TMDBVideo[]): Movie {
    const trailer = videos ? findTrailer(videos) : null;
    const trailerUrl = trailer ? getYouTubeEmbedUrl(trailer.key) : '';

    return {
        id: tmdbMovie.id.toString(),
        tmdbId: tmdbMovie.id,
        title: tmdbMovie.title,
        description: tmdbMovie.overview || 'No description available',
        longDescription: tmdbMovie.overview,
        rating: Math.round(tmdbMovie.vote_average * 10) / 10,
        year: tmdbMovie.release_date ? new Date(tmdbMovie.release_date).getFullYear() : new Date().getFullYear(),
        duration: 0, // Will be updated with details
        genres: tmdbMovie.genre_ids.map((id) => TMDB_GENRES[id] || 'Unknown'),
        posterUrl: getImageUrl(tmdbMovie.poster_path, 'w500'),
        backdropUrl: getImageUrl(tmdbMovie.backdrop_path, 'w1280'),
        trailerUrl,
        videoUrl: trailerUrl, // Use trailer as video for now
        trending: false,
        popular: false,
    };
}

/**
 * Convert TMDB movie details to app Movie type
 */
export function tmdbDetailsToMovie(
    details: TMDBMovieDetails,
    videos?: TMDBVideo[],
    cast?: TMDBCast[],
    crew?: TMDBCrew[]
): Movie {
    const trailer = videos ? findTrailer(videos) : null;
    const trailerUrl = trailer ? getYouTubeEmbedUrl(trailer.key) : '';
    const director = crew ? getDirector(crew) : undefined;

    return {
        id: details.id.toString(),
        tmdbId: details.id,
        title: details.title,
        description: details.overview || 'No description available',
        longDescription: details.overview,
        rating: Math.round(details.vote_average * 10) / 10,
        year: details.release_date ? new Date(details.release_date).getFullYear() : new Date().getFullYear(),
        duration: details.runtime || 0,
        genres: details.genres.map((g) => g.name),
        posterUrl: getImageUrl(details.poster_path, 'w500'),
        backdropUrl: getImageUrl(details.backdrop_path, 'w1280'),
        trailerUrl,
        videoUrl: trailerUrl,
        cast: cast?.slice(0, 10).map((c) => c.name),
        fullCast: cast?.slice(0, 20).map((c) => ({
            id: c.id,
            name: c.name,
            character: c.character,
            profileUrl: getImageUrl(c.profile_path, 'w300'),
        })),
        director,
        trending: false,
        popular: false,
    };
}

/**
 * Batch convert TMDB movies to app Movie type
 */
export function tmdbMoviesToMovies(tmdbMovies: TMDBMovie[]): Movie[] {
    return tmdbMovies.map((movie) => tmdbToMovie(movie));
}
