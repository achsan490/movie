// Demo video URLs for fallback when TMDB doesn't have streaming content
// These are sample videos from Google's video test suite

export const DEMO_VIDEOS = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
];

/**
 * Get a demo video URL based on movie ID
 * Uses movie ID to consistently return the same demo video for the same movie
 */
export function getDemoVideoUrl(movieId: string | number): string {
    const id = typeof movieId === 'string' ? parseInt(movieId) : movieId;
    const index = id % DEMO_VIDEOS.length;
    return DEMO_VIDEOS[index];
}

/**
 * Get video source for playback
 * Priority: YouTube trailer embed > Demo video
 */
export function getVideoSource(trailerUrl: string, movieId: string | number): {
    type: 'youtube' | 'video';
    url: string;
} {
    // If we have a YouTube trailer URL, use it
    if (trailerUrl && (trailerUrl.includes('youtube.com') || trailerUrl.includes('youtu.be'))) {
        return {
            type: 'youtube',
            url: trailerUrl,
        };
    }

    // Otherwise, use demo video
    return {
        type: 'video',
        url: getDemoVideoUrl(movieId),
    };
}
