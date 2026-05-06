'use client';

import React from 'react';

export const MovieCardSkeleton = () => {
    return (
        <div className="flex-shrink-0 w-[200px] sm:w-[240px] md:w-[280px]">
            <div className="aspect-[2/3] rounded-lg bg-dark-bg-tertiary skeleton" />
        </div>
    );
};

export const MovieRowSkeleton = () => {
    return (
        <div className="mb-8 md:mb-12">
            <div className="h-8 w-48 bg-dark-bg-tertiary skeleton rounded mb-4 mx-4 md:mx-8" />
            <div className="flex space-x-3 md:space-x-4 px-4 md:px-8">
                {[...Array(5)].map((_, i) => (
                    <MovieCardSkeleton key={i} />
                ))}
            </div>
        </div>
    );
};

export const HeroBannerSkeleton = () => {
    return (
        <div className="h-[70vh] md:h-[85vh] w-full bg-dark-bg-tertiary skeleton relative">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
                <div className="max-w-2xl space-y-4">
                    <div className="h-12 md:h-16 w-3/4 bg-dark-bg-tertiary skeleton rounded" />
                    <div className="h-6 w-1/2 bg-dark-bg-tertiary skeleton rounded" />
                    <div className="h-20 w-full bg-dark-bg-tertiary skeleton rounded" />
                    <div className="flex space-x-4">
                        <div className="h-12 w-32 bg-dark-bg-tertiary skeleton rounded" />
                        <div className="h-12 w-32 bg-dark-bg-tertiary skeleton rounded" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const MovieDetailSkeleton = () => {
    return (
        <div className="min-h-screen">
            <div className="h-[60vh] bg-dark-bg-tertiary skeleton relative">
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="aspect-[2/3] bg-dark-bg-tertiary skeleton rounded-lg" />
                    <div className="md:col-span-2 space-y-4">
                        <div className="h-12 w-3/4 bg-dark-bg-tertiary skeleton rounded" />
                        <div className="h-6 w-1/2 bg-dark-bg-tertiary skeleton rounded" />
                        <div className="h-32 w-full bg-dark-bg-tertiary skeleton rounded" />
                        <div className="flex space-x-4">
                            <div className="h-12 w-32 bg-dark-bg-tertiary skeleton rounded" />
                            <div className="h-12 w-32 bg-dark-bg-tertiary skeleton rounded" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
