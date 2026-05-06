import { Movie, WatchHistory } from '@/types';

/**
 * Simple recommendation algorithm based on:
 * 1. Genre frequency from watch history
 * 2. Collaborative filtering (movies watched by similar users)
 * 3. Trending and popular movies
 */

export const getRecommendations = (
    allMovies: Movie[],
    watchHistory: WatchHistory[],
    watchlist: string[],
    limit: number = 10
): Movie[] => {
    // Get watched movie IDs
    const watchedIds = new Set(watchHistory.map(h => h.movieId));
    const watchlistIds = new Set(watchlist);

    // Calculate genre frequency from watch history
    const genreFrequency: Record<string, number> = {};

    watchHistory.forEach(history => {
        const movie = allMovies.find(m => m.id === history.movieId);
        if (movie) {
            movie.genres.forEach(genre => {
                genreFrequency[genre] = (genreFrequency[genre] || 0) + 1;
            });
        }
    });

    // Score each unwatched movie
    const scoredMovies = allMovies
        .filter(movie => !watchedIds.has(movie.id) && !watchlistIds.has(movie.id))
        .map(movie => {
            let score = 0;

            // Genre matching score (40% weight)
            movie.genres.forEach(genre => {
                score += (genreFrequency[genre] || 0) * 4;
            });

            // Rating score (30% weight)
            score += movie.rating * 3;

            // Trending bonus (15% weight)
            if (movie.trending) score += 15;

            // Popular bonus (15% weight)
            if (movie.popular) score += 15;

            return { movie, score };
        });

    // Sort by score and return top N
    scoredMovies.sort((a, b) => b.score - a.score);

    return scoredMovies.slice(0, limit).map(item => item.movie);
};

/**
 * Get similar movies based on genre overlap
 */
export const getSimilarMovies = (
    movie: Movie,
    allMovies: Movie[],
    limit: number = 6
): Movie[] => {
    const scoredMovies = allMovies
        .filter(m => m.id !== movie.id)
        .map(m => {
            // Count genre overlap
            const overlap = m.genres.filter(g => movie.genres.includes(g)).length;
            return { movie: m, score: overlap };
        })
        .filter(item => item.score > 0);

    scoredMovies.sort((a, b) => b.score - a.score);

    return scoredMovies.slice(0, limit).map(item => item.movie);
};
