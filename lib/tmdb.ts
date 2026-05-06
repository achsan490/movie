// TMDB API Service Layer
// Documentation: https://developer.themoviedb.org/docs

const TMDB_API_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';
const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_API_READ_ACCESS_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_READ_ACCESS_TOKEN;

// TMDB API Response Types
export interface TMDBMovie {
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    vote_average: number;
    vote_count: number;
    genre_ids: number[];
    adult: boolean;
    popularity: number;
    video: boolean;
    original_language: string;
}

export interface TMDBMovieDetails extends TMDBMovie {
    runtime: number | null;
    genres: { id: number; name: string }[];
    production_companies: { id: number; name: string; logo_path: string | null }[];
    production_countries: { iso_3166_1: string; name: string }[];
    spoken_languages: { iso_639_1: string; name: string }[];
    status: string;
    tagline: string | null;
    budget: number;
    revenue: number;
    homepage: string | null;
    imdb_id: string | null;
}

export interface TMDBVideo {
    id: string;
    key: string;
    name: string;
    site: string;
    size: number;
    type: string;
    official: boolean;
    published_at: string;
}

export interface TMDBCast {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
    order: number;
}

export interface TMDBCrew {
    id: number;
    name: string;
    job: string;
    department: string;
    profile_path: string | null;
}

// Genre mapping
export const TMDB_GENRES: { [key: number]: string } = {
    28: 'Action',
    12: 'Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentary',
    18: 'Drama',
    10751: 'Family',
    14: 'Fantasy',
    36: 'History',
    27: 'Horror',
    10402: 'Music',
    9648: 'Mystery',
    10749: 'Romance',
    878: 'Sci-Fi',
    10770: 'TV Movie',
    53: 'Thriller',
    10752: 'War',
    37: 'Western',
};

// Helper function to get authorization headers
function getHeaders(): HeadersInit {
    if (TMDB_API_READ_ACCESS_TOKEN) {
        return {
            Authorization: `Bearer ${TMDB_API_READ_ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
        };
    }
    return {
        'Content-Type': 'application/json',
    };
}

// Helper function to build URL with API key
function buildUrl(endpoint: string, params: Record<string, string> = {}): string {
    const url = new URL(`${TMDB_API_BASE_URL}${endpoint}`);

    // Add API key if using v3 auth
    if (TMDB_API_KEY && !TMDB_API_READ_ACCESS_TOKEN) {
        url.searchParams.append('api_key', TMDB_API_KEY);
    }

    // Add other params
    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
    });

    return url.toString();
}

// Helper function to get image URL
export function getImageUrl(path: string | null, size: 'w200' | 'w300' | 'w500' | 'w780' | 'w1280' | 'original' = 'original'): string {
    if (!path) return '/placeholder-images/no-image.jpg';
    return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

// Fetch trending movies
export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'week'): Promise<TMDBMovie[]> {
    try {
        const url = buildUrl(`/trending/movie/${timeWindow}`);
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 3600 }, // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching trending movies:', error);
        return [];
    }
}

// Fetch popular movies
export async function getPopularMovies(page: number = 1): Promise<TMDBMovie[]> {
    try {
        const url = buildUrl('/movie/popular', { page: page.toString() });
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching popular movies:', error);
        return [];
    }
}

// Fetch top rated movies
export async function getTopRatedMovies(page: number = 1): Promise<TMDBMovie[]> {
    try {
        const url = buildUrl('/movie/top_rated', { page: page.toString() });
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching top rated movies:', error);
        return [];
    }
}

// Fetch upcoming movies
export async function getUpcomingMovies(page: number = 1): Promise<TMDBMovie[]> {
    try {
        const url = buildUrl('/movie/upcoming', { page: page.toString() });
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching upcoming movies:', error);
        return [];
    }
}

// Fetch movies by genre
export async function getMoviesByGenre(genreId: number, page: number = 1): Promise<TMDBMovie[]> {
    try {
        const url = buildUrl('/discover/movie', {
            with_genres: genreId.toString(),
            page: page.toString(),
            sort_by: 'popularity.desc',
        });
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching movies by genre:', error);
        return [];
    }
}

// Fetch movie recommendations
export async function getMovieRecommendations(movieId: number, page: number = 1): Promise<TMDBMovie[]> {
    try {
        const url = buildUrl(`/movie/${movieId}/recommendations`, { page: page.toString() });
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching movie recommendations:', error);
        return [];
    }
}

// Search movies
export async function searchMovies(query: string, page: number = 1): Promise<TMDBMovie[]> {
    try {
        if (!query.trim()) return [];

        const url = buildUrl('/search/movie', {
            query: query,
            page: page.toString(),
        });
        const response = await fetch(url, {
            headers: getHeaders(),
            cache: 'no-store', // Don't cache search results
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error searching movies:', error);
        return [];
    }
}

// Get movie details
export async function getMovieDetails(movieId: number): Promise<TMDBMovieDetails | null> {
    try {
        const url = buildUrl(`/movie/${movieId}`);
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 86400 }, // Cache for 24 hours
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching movie details:', error);
        return null;
    }
}

// Get movie videos (trailers, teasers, etc.)
export async function getMovieVideos(movieId: number): Promise<TMDBVideo[]> {
    try {
        const url = buildUrl(`/movie/${movieId}/videos`);
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 86400 },
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching movie videos:', error);
        return [];
    }
}

// Get movie credits (cast and crew)
export async function getMovieCredits(movieId: number): Promise<{ cast: TMDBCast[]; crew: TMDBCrew[] }> {
    try {
        const url = buildUrl(`/movie/${movieId}/credits`);
        const response = await fetch(url, {
            headers: getHeaders(),
            next: { revalidate: 86400 },
        });

        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.status}`);
        }

        const data = await response.json();
        return {
            cast: data.cast || [],
            crew: data.crew || [],
        };
    } catch (error) {
        console.error('Error fetching movie credits:', error);
        return { cast: [], crew: [] };
    }
}

// Get YouTube trailer URL
export function getYouTubeUrl(key: string): string {
    return `https://www.youtube.com/watch?v=${key}`;
}

// Get YouTube embed URL
export function getYouTubeEmbedUrl(key: string): string {
    return `https://www.youtube.com/embed/${key}`;
}

// Helper to find trailer from videos
export function findTrailer(videos: TMDBVideo[]): TMDBVideo | null {
    // Prioritize official trailers
    const officialTrailer = videos.find(
        (v) => v.type === 'Trailer' && v.site === 'YouTube' && v.official
    );
    if (officialTrailer) return officialTrailer;

    // Fallback to any trailer
    const anyTrailer = videos.find((v) => v.type === 'Trailer' && v.site === 'YouTube');
    if (anyTrailer) return anyTrailer;

    // Fallback to teaser
    const teaser = videos.find((v) => v.type === 'Teaser' && v.site === 'YouTube');
    return teaser || null;
}

// Helper to get director from crew
export function getDirector(crew: TMDBCrew[]): string | undefined {
    const director = crew.find((c) => c.job === 'Director');
    return director?.name;
}
