'use client';

import React from 'react';

interface YouTubePlayerProps {
    url: string;
    title?: string;
}

const YouTubePlayer: React.FC<YouTubePlayerProps> = ({ url, title }) => {
    // Extract video ID from YouTube URL
    const getYouTubeId = (url: string): string | null => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
    };

    const videoId = getYouTubeId(url);

    if (!videoId) {
        return (
            <div className="w-full aspect-video bg-dark-bg-tertiary flex items-center justify-center">
                <p className="text-white">Invalid YouTube URL</p>
            </div>
        );
    }

    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;

    return (
        <div className="relative w-full aspect-video bg-black">
            <iframe
                src={embedUrl}
                title={title || 'YouTube video player'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
            />
        </div>
    );
};

export default YouTubePlayer;
