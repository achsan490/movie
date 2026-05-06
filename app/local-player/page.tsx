'use client';

import React, { useState, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoPlayer from '@/components/VideoPlayer';
import HeroHeader from '@/components/HeroHeader';
import { Upload, Film, Play, FileVideo, Command, Monitor, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LocalPlayerPage() {
    const [videoFile, setVideoFile] = useState<string | null>(null);
    const [videoTitle, setVideoTitle] = useState<string>('');
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (file: File) => {
        if (file && file.type.startsWith('video/')) {
            const url = URL.createObjectURL(file);
            setVideoFile(url);
            setVideoTitle(file.name.replace(/\.[^/.]+$/, '')); // Remove extension
        } else {
            alert('Please select a valid video file (MP4, WebM, etc.)');
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFileSelect(file);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file) {
            handleFileSelect(file);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleReset = () => {
        if (videoFile) {
            URL.revokeObjectURL(videoFile);
        }
        setVideoFile(null);
        setVideoTitle('');
    };

    return (
        <main className="min-h-screen bg-dark-bg overflow-x-hidden">
            <Navbar />

            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-netflix-red/10 blur-[120px] rounded-full pointer-events-none opacity-40 z-0" />

            {/* Hero            {/* Header Content Removed */}
            <div className="relative pt-24 pb-8 px-4 sm:px-6 lg:px-8">
                {/* Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none opacity-30" />
            </div>

            {/* Content - Constrained Width */}
            <div className="relative z-10 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto min-h-[50vh]">

                <AnimatePresence mode="wait">
                    {!videoFile ? (
                        <motion.div
                            key="upload-zone"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                className={`relative group border-2 border-dashed rounded-3xl p-8 md:p-16 text-center transition-all duration-300 cursor-pointer overflow-hidden ${isDragging
                                    ? 'border-netflix-red bg-netflix-red/5 scale-[1.02] shadow-[0_0_50px_rgba(229,9,20,0.2)]'
                                    : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                                    }`}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="video/*"
                                    onChange={handleFileInput}
                                    className="hidden"
                                />

                                {/* Animated Background Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-netflix-red/0 via-transparent to-netflix-red/0 group-hover:from-netflix-red/5 group-hover:to-transparent transition-all duration-700" />

                                <div className="relative z-10 flex flex-col items-center">
                                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 transition-all duration-300 ${isDragging ? 'bg-netflix-red text-white scale-110' : 'bg-white/5 text-netflix-red group-hover:bg-white/10 group-hover:scale-105'
                                        }`}>
                                        <Upload size={48} strokeWidth={1.5} />
                                    </div>

                                    <h2 className="text-3xl font-bold text-white mb-4">
                                        {isDragging ? 'Drop to Play' : 'Drag & Drop Video File'}
                                    </h2>

                                    <p className="text-text-secondary mb-8 max-w-md mx-auto text-lg">
                                        Support for MP4, WebM, OGG, and MOV formats. <br />
                                        No upload needed - plays instantly from your device.
                                    </p>

                                    <button className="btn-primary px-10 py-4 text-lg rounded-full shadow-lg shadow-netflix-red/20 group-hover:shadow-netflix-red/40 transition-all">
                                        Select Video File
                                    </button>
                                </div>
                            </div>

                            {/* Features Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 opacity-70">
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <Monitor className="text-netflix-red" size={24} />
                                    <div>
                                        <h4 className="text-white font-medium">No Data Usage</h4>
                                        <p className="text-xs text-text-muted">Files stay on your device</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <Zap className="text-netflix-red" size={24} />
                                    <div>
                                        <h4 className="text-white font-medium">Instant Playback</h4>
                                        <p className="text-xs text-text-muted">No buffering or loading</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <Command className="text-netflix-red" size={24} />
                                    <div>
                                        <h4 className="text-white font-medium">Keyboard Control</h4>
                                        <p className="text-xs text-text-muted">Full shortcut support</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="player-view"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="space-y-6"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 bg-black">
                                <VideoPlayer
                                    src={videoFile}
                                    title={videoTitle}
                                />
                            </div>

                            <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                                <div className="flex items-center space-x-4 w-full md:w-auto">
                                    <div className="w-14 h-14 rounded-xl bg-netflix-red/20 flex items-center justify-center border border-netflix-red/30">
                                        <FileVideo size={28} className="text-netflix-red" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg mb-1 line-clamp-1">
                                            {videoTitle}
                                        </h3>
                                        <p className="text-text-secondary text-sm flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            Now Playing via Local Player
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={handleReset}
                                    className="btn-secondary w-full md:w-auto"
                                >
                                    Eject & Load New File
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <Footer />
        </main>
    );
}
