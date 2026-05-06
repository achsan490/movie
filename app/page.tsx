import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';
import { getTrendingMovies, getPopularMovies, getMoviesByGenre, getTopRatedMovies, getUpcomingMovies } from '@/lib/tmdb';
import { tmdbMoviesToMovies } from '@/lib/tmdbMappers';

export default async function Home() {
  // Fetch movies from TMDB API
  const [trendingData, popularData, topRatedData, upcomingData, actionData, dramaData, sciFiData, comedyData] = await Promise.all([
    getTrendingMovies('week'),
    getPopularMovies(1),
    getTopRatedMovies(1),
    getUpcomingMovies(1),
    getMoviesByGenre(28, 1), // Action
    getMoviesByGenre(18, 1), // Drama
    getMoviesByGenre(878, 1), // Sci-Fi
    getMoviesByGenre(35, 1), // Comedy
  ]);

  // Convert TMDB data to app Movie type
  const trendingMovies = tmdbMoviesToMovies(trendingData).map(m => ({ ...m, trending: true }));
  const popularMovies = tmdbMoviesToMovies(popularData).map(m => ({ ...m, popular: true }));
  const topRatedMovies = tmdbMoviesToMovies(topRatedData);
  const upcomingMovies = tmdbMoviesToMovies(upcomingData);
  const actionMovies = tmdbMoviesToMovies(actionData);
  const dramaMovies = tmdbMoviesToMovies(dramaData);
  const sciFiMovies = tmdbMoviesToMovies(sciFiData);
  const comedyMovies = tmdbMoviesToMovies(comedyData);

  // Combine all movies for "All Movies" section
  const allMovies = [
    ...trendingMovies,
    ...popularMovies,
    ...topRatedMovies,
    ...upcomingMovies,
    ...actionMovies,
    ...dramaMovies,
    ...sciFiMovies,
    ...comedyMovies,
  ].filter((movie, index, self) =>
    index === self.findIndex((m) => m.id === movie.id)
  );

  // Featured movies for hero banner (trending movies)
  const featuredMovies = trendingMovies.slice(0, 5);

  return (
    <main className="min-h-screen bg-bg-void overflow-x-hidden selection:bg-primary-red selection:text-white">
      <div className="aurora-bg" />
      <Navbar />

      {/* Hero Banner */}
      <HeroBanner movies={featuredMovies.length > 0 ? featuredMovies : allMovies.slice(0, 5)} />

      {/* Movie Rows */}
      <div className="relative -mt-40 z-20 pb-20 space-y-4">
        {trendingMovies.length > 0 && (
          <MovieRow title="Trending Now" movies={trendingMovies} />
        )}

        {upcomingMovies.length > 0 && (
          <MovieRow title="Coming Soon" movies={upcomingMovies} />
        )}

        {popularMovies.length > 0 && (
          <MovieRow title="Popular on CineStream" movies={popularMovies} />
        )}

        {topRatedMovies.length > 0 && (
          <MovieRow title="Top Rated Movies" movies={topRatedMovies} />
        )}

        {actionMovies.length > 0 && (
          <MovieRow title="Action Movies" movies={actionMovies} />
        )}

        {dramaMovies.length > 0 && (
          <MovieRow title="Drama" movies={dramaMovies} />
        )}

        {sciFiMovies.length > 0 && (
          <MovieRow title="Sci-Fi & Fantasy" movies={sciFiMovies} />
        )}

        {comedyMovies.length > 0 && (
          <MovieRow title="Comedies" movies={comedyMovies} />
        )}

        {/* All Movies */}
        <MovieRow title="All Movies" movies={allMovies} />
      </div>

      <Footer />
    </main>
  );
}
