'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    Pause,
    Volume2,
    VolumeX,
    Maximize,
    Minimize,
    SkipBack,
    SkipForward,
    Settings,
} from 'lucide-react';

interface VideoPlayerProps {
    src: string;
    poster?: string;
    title?: string;
    onTimeUpdate?: (currentTime: number, duration: number) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
    src,
    poster,
    title,
    onTimeUpdate,
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showControls, setShowControls] = useState(true);
    const [playbackRate, setPlaybackRate] = useState(1);
    const [showSettings, setShowSettings] = useState(false);
    const [buffered, setBuffered] = useState(0);

    const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 2];

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleLoadedMetadata = () => {
            setDuration(video.duration);
        };

        const handleTimeUpdate = () => {
            setCurrentTime(video.currentTime);
            if (onTimeUpdate) {
                onTimeUpdate(video.currentTime, video.duration);
            }
        };

        const handleProgress = () => {
            if (video.buffered.length > 0) {
                const bufferedEnd = video.buffered.end(video.buffered.length - 1);
                const percentage = (bufferedEnd / video.duration) * 100;
                setBuffered(percentage);
            }
        };

        video.addEventListener('loadedmetadata', handleLoadedMetadata);
        video.addEventListener('timeupdate', handleTimeUpdate);
        video.addEventListener('progress', handleProgress);

        return () => {
            video.removeEventListener('loadedmetadata', handleLoadedMetadata);
            video.removeEventListener('timeupdate', handleTimeUpdate);
            video.removeEventListener('progress', handleProgress);
        };
    }, [onTimeUpdate]);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (!videoRef.current) return;

            switch (e.key) {
                case ' ':
                    e.preventDefault();
                    togglePlay();
                    break;
                case 'f':
                case 'F':
                    toggleFullscreen();
                    break;
                case 'm':
                case 'M':
                    toggleMute();
                    break;
                case 'ArrowLeft':
                    seek(-10);
                    break;
                case 'ArrowRight':
                    seek(10);
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    changeVolume(0.1);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    changeVolume(-0.1);
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, []);

    // Auto-hide controls
    useEffect(() => {
        if (isPlaying) {
            resetControlsTimeout();
        }

        return () => {
            if (controlsTimeoutRef.current) {
                clearTimeout(controlsTimeoutRef.current);
            }
        };
    }, [isPlaying]);

    const resetControlsTimeout = () => {
        if (controlsTimeoutRef.current) {
            clearTimeout(controlsTimeoutRef.current);
        }
        setShowControls(true);
        controlsTimeoutRef.current = setTimeout(() => {
            if (isPlaying) {
                setShowControls(false);
            }
        }, 3000);
    };

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const seek = (seconds: number) => {
        if (videoRef.current) {
            videoRef.current.currentTime = Math.max(
                0,
                Math.min(duration, videoRef.current.currentTime + seconds)
            );
        }
    };

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!videoRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        videoRef.current.currentTime = pos * duration;
    };

    const changeVolume = (delta: number) => {
        const newVolume = Math.max(0, Math.min(1, volume + delta));
        setVolume(newVolume);
        if (videoRef.current) {
            videoRef.current.volume = newVolume;
        }
        if (newVolume === 0) {
            setIsMuted(true);
        } else if (isMuted) {
            setIsMuted(false);
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const toggleFullscreen = () => {
        if (!containerRef.current) return;

        if (!isFullscreen) {
            if (containerRef.current.requestFullscreen) {
                containerRef.current.requestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
        setIsFullscreen(!isFullscreen);
    };

    const changePlaybackRate = (rate: number) => {
        if (videoRef.current) {
            videoRef.current.playbackRate = rate;
            setPlaybackRate(rate);
            setShowSettings(false);
        }
    };

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = Math.floor(seconds % 60);

        if (h > 0) {
            return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        }
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div
            ref={containerRef}
            className="relative bg-black w-full aspect-video group"
            onMouseMove={resetControlsTimeout}
            onMouseLeave={() => isPlaying && setShowControls(false)}
        >
            {/* Video Element */}
            <video
                ref={videoRef}
                src={src}
                poster={poster}
                className="w-full h-full"
                onClick={togglePlay}
            />

            {/* Controls Overlay */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end pointer-events-none"
                    >
                        <div className="p-4 md:p-6 pointer-events-auto">
                            {/* Title */}
                            {title && (
                                <h2 className="text-white text-xl md:text-2xl font-bold mb-4">
                                    {title}
                                </h2>
                            )}

                            {/* Progress Bar */}
                            <div className="mb-4">
                                <div
                                    className="h-1 bg-white/30 rounded-full cursor-pointer relative group/progress"
                                    onClick={handleProgressClick}
                                >
                                    {/* Buffered */}
                                    <div
                                        className="absolute h-full bg-white/50 rounded-full"
                                        style={{ width: `${buffered}%` }}
                                    />
                                    {/* Progress */}
                                    <div
                                        className="absolute h-full bg-netflix-red rounded-full"
                                        style={{ width: `${(currentTime / duration) * 100}%` }}
                                    />
                                    {/* Hover indicator */}
                                    <div className="absolute -top-1 h-3 w-3 bg-netflix-red rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity"
                                        style={{ left: `${(currentTime / duration) * 100}%`, transform: 'translateX(-50%)' }}
                                    />
                                </div>
                                <div className="flex justify-between text-xs text-white mt-1">
                                    <span>{formatTime(currentTime)}</span>
                                    <span>{formatTime(duration)}</span>
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    {/* Play/Pause */}
                                    <button
                                        onClick={togglePlay}
                                        className="text-white hover:text-netflix-red transition-colors"
                                    >
                                        {isPlaying ? <Pause size={28} /> : <Play size={28} />}
                                    </button>

                                    {/* Skip Back */}
                                    <button
                                        onClick={() => seek(-10)}
                                        className="text-white hover:text-netflix-red transition-colors"
                                    >
                                        <SkipBack size={24} />
                                    </button>

                                    {/* Skip Forward */}
                                    <button
                                        onClick={() => seek(10)}
                                        className="text-white hover:text-netflix-red transition-colors"
                                    >
                                        <SkipForward size={24} />
                                    </button>

                                    {/* Volume */}
                                    <div className="flex items-center space-x-2 group/volume">
                                        <button
                                            onClick={toggleMute}
                                            className="text-white hover:text-netflix-red transition-colors"
                                        >
                                            {isMuted || volume === 0 ? (
                                                <VolumeX size={24} />
                                            ) : (
                                                <Volume2 size={24} />
                                            )}
                                        </button>
                                        <input
                                            type="range"
                                            min="0"
                                            max="1"
                                            step="0.01"
                                            value={isMuted ? 0 : volume}
                                            onChange={(e) => changeVolume(parseFloat(e.target.value) - volume)}
                                            className="w-0 group-hover/volume:w-20 transition-all opacity-0 group-hover/volume:opacity-100"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4">
                                    {/* Playback Speed */}
                                    <div className="relative">
                                        <button
                                            onClick={() => setShowSettings(!showSettings)}
                                            className="text-white hover:text-netflix-red transition-colors flex items-center space-x-1"
                                        >
                                            <Settings size={24} />
                                            <span className="text-sm">{playbackRate}x</span>
                                        </button>

                                        {showSettings && (
                                            <div className="absolute bottom-full right-0 mb-2 bg-dark-bg-secondary rounded p-2 min-w-[120px]">
                                                {playbackRates.map((rate) => (
                                                    <button
                                                        key={rate}
                                                        onClick={() => changePlaybackRate(rate)}
                                                        className={`block w-full text-left px-3 py-2 rounded text-sm ${rate === playbackRate
                                                            ? 'bg-netflix-red text-white'
                                                            : 'text-white hover:bg-white/10'
                                                            }`}
                                                    >
                                                        {rate}x
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Fullscreen */}
                                    <button
                                        onClick={toggleFullscreen}
                                        className="text-white hover:text-netflix-red transition-colors"
                                    >
                                        {isFullscreen ? <Minimize size={24} /> : <Maximize size={24} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Center Play Button (when paused) */}
            {!isPlaying && (
                <motion.button
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={togglePlay}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-netflix-red/90 hover:bg-netflix-red flex items-center justify-center transition-all hover:scale-110"
                >
                    <Play size={40} fill="white" color="white" />
                </motion.button>
            )}
        </div>
    );
};

export default VideoPlayer;
