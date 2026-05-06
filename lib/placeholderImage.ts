// Placeholder image utility for missing TMDB images
export function getPlaceholderImage(title: string, type: 'poster' | 'backdrop' = 'poster'): string {
    const dimensions = type === 'poster' ? '280x420' : '1920x1080';
    return `https://via.placeholder.com/${dimensions}/1a1a1a/ffffff?text=${encodeURIComponent(title)}`;
}
