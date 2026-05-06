'use client';

import React, { use, useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MovieRow from '@/components/MovieRow';
import CastCarousel from '@/components/CastCarousel';
import { Play, Plus, Check, Star, Calendar, Clock, Film } from 'lucide-react';
import { Movie } from '@/types';
import { useWatchlist } from '@/context/WatchlistContext';
import { getMovieDetails, getMovieVideos, getMovieCredits, getPopularMovies, getMovieRecommendations } from '@/lib/tmdb';
import { tmdbDetailsToMovie, tmdbMoviesToMovies } from '@/lib/tmdbMappers';
import { motion } from 'framer-motion';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function MovieDetailPage({ params }: PageProps) {
    const { id } = use(params);
    const { isInWatchlist, toggleWatchlist } = useWatchlist();

    const [movie, setMovie] = useState<Movie | null>(null);
    const [similarMovies, setSimilarMovies] = useState<Movie[]>([]);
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

                // Fetch movie details, videos, credits, AND recommendations in parallel
                const [details, videos, credits, recommendations] = await Promise.all([
                    getMovieDetails(movieId),
                    getMovieVideos(movieId),
                    getMovieCredits(movieId),
                    getMovieRecommendations(movieId)
                ]);

                if (!details) {
                    notFound();
                    return;
                }

                // Convert to app Movie type
                const movieData = tmdbDetailsToMovie(details, videos, credits.cast, credits.crew);
                setMovie(movieData);

                // Use recommendations if available, otherwise fallback to popular
                if (recommendations && recommendations.length > 0) {
                    setSimilarMovies(tmdbMoviesToMovies(recommendations));
                } else {
                    const popularData = await getPopularMovies(1);
                    setSimilarMovies(tmdbMoviesToMovies(popularData.slice(0, 10)));
                }
            } catch (error) {
                console.error('Error fetching movie data:', error);
                notFound();
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovieData();
    }, [id]);

    if (isLoading) {
        return (
            <main className="min-h-screen bg-dark-bg">
                <Navbar />
                <div className="flex items-center justify-center h-screen">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
                        <div className="text-white text-lg animate-pulse">Loading Movie Details...</div>
                    </div>
                </div>
            </main>
        );
    }

    if (!movie) {
        notFound();
    }

    const inWatchlist = isInWatchlist(movie.id);

    return (
        <main className="min-h-screen bg-dark-bg overflow-x-hidden">
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[70vh] w-full">
                <div className="absolute inset-0">
                    <img
                        src={movie.backdropUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://via.placeholder.com/1920x1080/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}`;
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/40 to-transparent" />
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 md:-mt-64 relative z-10 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">

                    {/* Poster (Left Column) */}
                    <div className="md:col-span-3 lg:col-span-3 flex justify-center md:justify-start md:items-start">
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="relative w-56 md:w-full rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 group"
                        >
                            <img
                                src={movie.posterUrl}
                                alt={movie.title}
                                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = `https://via.placeholder.com/280x420/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}`;
                                }}
                            />
                            {/* Reflection effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </motion.div>
                    </div>

                    {/* Details (Right Column) */}
                    <div className="md:col-span-9 lg:col-span-9 space-y-8">
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 tracking-tight leading-tight">
                                {movie.title}
                            </h1>

                            {/* Meta Info */}
                            <div className="flex flex-wrap items-center gap-6 text-text-secondary mb-6">
                                <div className="flex items-center space-x-2 bg-yellow-500/10 px-3 py-1 rounded-lg border border-yellow-500/20">
                                    <Star size={18} className="text-yellow-500" fill="#eab308" />
                                    <span className="text-yellow-500 font-bold text-lg">
                                        {movie.rating}
                                    </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Calendar size={18} />
                                    <span>{movie.year}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Clock size={18} />
                                    <span>{movie.duration} min</span>
                                </div>
                                {movie.director && (
                                    <div className="flex items-center space-x-2">
                                        <Film size={18} />
                                        <span>Dir: {movie.director}</span>
                                    </div>
                                )}
                            </div>

                            {/* Genres */}
                            <div className="flex flex-wrap gap-2 mb-8">
                                {movie.genres.map((genre) => (
                                    <span
                                        key={genre}
                                        className="px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-sm font-medium border border-white/10 transition-colors cursor-default"
                                    >
                                        {genre}
                                    </span>
                                ))}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-4 mb-8">
                                <Link
                                    href={`/watch/${movie.id}`}
                                    className="btn-primary flex items-center space-x-3 px-8 py-4 text-lg"
                                >
                                    <Play size={24} fill="white" />
                                    <span>Play Now</span>
                                </Link>

                                <button
                                    onClick={() => toggleWatchlist(movie.id)}
                                    className="btn-secondary flex items-center space-x-3 px-8 py-4 text-lg group"
                                >
                                    {inWatchlist ? (
                                        <>
                                            <Check size={24} className="text-green-500" />
                                            <span>In My List</span>
                                        </>
                                    ) : (
                                        <>
                                            <Plus size={24} className="group-hover:scale-110 transition-transform" />
                                            <span>Add to List</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Description */}
                            <div className="mb-8 p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                                <h3 className="text-white font-semibold mb-3 text-lg">Synopsis</h3>
                                <p className="text-text-secondary text-lg leading-relaxed font-light">
                                    {movie.longDescription || movie.description}
                                </p>
                            </div>

                            {/* Cast Carousel */}
                            {movie.fullCast && movie.fullCast.length > 0 && (
                                <div className="mb-10">
                                    <CastCarousel cast={movie.fullCast} />
                                </div>
                            )}

                            {/* Trailer & More Like This */}
                            <div className="space-y-12">
                                {/* Trailer Section */}
                                <div>
                                    <h3 className="text-white font-semibold mb-4 text-xl flex items-center gap-2">
                                        <Film className="text-netflix-red" />
                                        Official Trailer
                                    </h3>
                                    <div className="aspect-video bg-black/50 rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                                        <video
                                            src={movie.trailerUrl}
                                            controls
                                            poster={movie.backdropUrl}
                                            className="w-full h-full"
                                        />
                                    </div>
                                </div>

                                {/* Similar Movies Section */}
                                {similarMovies.length > 0 && (
                                    <div className="pt-4 border-t border-white/5">
                                        <MovieRow title="More Like This" movies={similarMovies} />
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
