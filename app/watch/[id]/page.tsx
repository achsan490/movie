'use client';

import React, { use, useEffect, useState } from 'react';
import { notFound, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';
import YouTubePlayer from '@/components/YouTubePlayer';
import MovieRow from '@/components/MovieRow';
import { Movie } from '@/types';
import { useRecommendations } from '@/context/RecommendationContext';
import { getMovieDetails, getMovieVideos, getMovieCredits, getPopularMovies } from '@/lib/tmdb';
import { tmdbDetailsToMovie, tmdbMoviesToMovies } from '@/lib/tmdbMappers';
import { getDemoVideoUrl } from '@/lib/demoVideos';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function WatchPage({ params }: PageProps) {
    const { id } = use(params);
    const router = useRouter();
    const { addToHistory } = useRecommendations();

    const [movie, setMovie] = useState<Movie | null>(null);
    const [similarMovies, setSimilarMovies] = useState<Movie[]>([]);
    const [videoUrl, setVideoUrl] = useState<string>('');
    const [isYouTube, setIsYouTube] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMovieData = async () => {
            setIsLoading(true);
            try {
                const movieId = parseInt(id);
                if (isNaN(movieId)) {
                    notFound();
                    return;
                }

                // Fetch movie details, videos, and credits in parallel
                const [details, videos, credits] = await Promise.all([
                    getMovieDetails(movieId),
                    getMovieVideos(movieId),
                    getMovieCredits(movieId),
                ]);

                if (!details) {
                    notFound();
                    return;
                }

                // Convert to app Movie type
                const movieData = tmdbDetailsToMovie(details, videos, credits.cast, credits.crew);
                setMovie(movieData);

                // Determine video source: YouTube trailer or demo video
                if (movieData.trailerUrl && (movieData.trailerUrl.includes('youtube.com') || movieData.trailerUrl.includes('youtu.be'))) {
                    // Use YouTube trailer
                    setVideoUrl(movieData.trailerUrl);
                    setIsYouTube(true);
                } else {
                    // Use demo video as fallback
                    setVideoUrl(getDemoVideoUrl(movieId));
                    setIsYouTube(false);
                }

                // Add to watch history
                addToHistory(movieData.id, 0);

                // Fetch similar movies
                const popularData = await getPopularMovies(1);
                const similar = tmdbMoviesToMovies(popularData.slice(0, 6));
                setSimilarMovies(similar);
            } catch (error) {
                console.error('Error fetching movie data:', error);
                notFound();
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovieData();
    }, [id, addToHistory]);

    const handleTimeUpdate = (currentTime: number, duration: number) => {
        if (!movie) return;
        const progress = (currentTime / duration) * 100;
        if (progress > 10) {
            // Update watch history with progress
            addToHistory(movie.id, progress);
        }
    };

    if (isLoading) {
        return (
            <main className="min-h-screen bg-dark-bg flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </main>
        );
    }

    if (!movie) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-dark-bg">
            {/* Back Button */}
            <div className="absolute top-4 left-4 z-50">
                <button
                    onClick={() => router.back()}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white transition-all"
                >
                    <ArrowLeft size={20} />
                    <span>Back</span>
                </button>
            </div>

            {/* Video Player */}
            <div className="w-full">
                {isYouTube ? (
                    <YouTubePlayer url={videoUrl} title={movie.title} />
                ) : (
                    <VideoPlayer
                        src={videoUrl}
                        poster={movie.backdropUrl}
                        title={movie.title}
                        onTimeUpdate={handleTimeUpdate}
                    />
                )}
            </div>

            {/* Movie Info */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    {/* Video Type Badge */}
                    {isYouTube ? (
                        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-red-600 text-white text-sm font-medium">
                            🎬 Official Trailer
                        </div>
                    ) : (
                        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-blue-600 text-white text-sm font-medium">
                            🎥 Demo Video
                        </div>
                    )}

                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {movie.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 text-text-secondary mb-4">
                        <div className="flex items-center space-x-2">
                            <span className="text-yellow-400">★</span>
                            <span className="text-white font-semibold">{movie.rating}</span>
                        </div>
                        <span>•</span>
                        <span className="text-white">{movie.year}</span>
                        <span>•</span>
                        <span className="text-white">{movie.duration} min</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {movie.genres.map((genre) => (
                            <span
                                key={genre}
                                className="px-3 py-1 rounded-full bg-white/10 text-white text-sm"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>

                    <p className="text-text-secondary text-lg max-w-3xl">
                        {movie.longDescription || movie.description}
                    </p>

                    {movie.cast && movie.cast.length > 0 && (
                        <div className="mt-4">
                            <span className="text-white font-semibold">Cast: </span>
                            <span className="text-text-secondary">{movie.cast.join(', ')}</span>
                        </div>
                    )}

                    {movie.director && (
                        <div className="mt-2">
                            <span className="text-white font-semibold">Director: </span>
                            <span className="text-text-secondary">{movie.director}</span>
                        </div>
                    )}

                    {/* Note about video source */}
                    <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
                        <p className="text-text-secondary text-sm">
                            {isYouTube ? (
                                <>
                                    <strong className="text-white">Note:</strong> You're watching the official trailer from TMDB.
                                    Full movie streaming requires integration with licensed streaming services.
                                </>
                            ) : (
                                <>
                                    <strong className="text-white">Note:</strong> This is a demo video for preview purposes.
                                    Full movie streaming requires integration with licensed streaming services.
                                </>
                            )}
                        </p>
                    </div>
                </div>

                {/* More Like This */}
                {similarMovies.length > 0 && (
                    <div className="mt-12">
                        <MovieRow title="More Like This" movies={similarMovies} />
                    </div>
                )}
            </div>
        </main>
    );
}
