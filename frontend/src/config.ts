
// Centralized configuration for the application

export const BACKEND_URL = 'http://localhost:5001';
export const API_BASE_URL = `${BACKEND_URL}/api`;

/**
 * Helper to construct full image URLs from relative paths
 * Handles cases where the path might already be absolute
 */
export const getImageUrl = (path: string | undefined | null): string => {
    if (!path) return '';

    if (path.startsWith('data:')) return path;
    if (path.startsWith('http')) return path;

    // Remove leading slash if any to normalize
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;

    // Handle relative paths that should be in uploads
    if (cleanPath.startsWith('uploads/')) {
        return `${BACKEND_URL}/${cleanPath}`;
    }

    // If it's just a filename or does not have uploads/ prefix, check if it's a photo or from photos dir
    if (cleanPath.includes('photo-') || cleanPath.includes('profile-') || cleanPath.includes('image-')) {
        // Most of our images are in uploads/photos/
        return `${BACKEND_URL}/uploads/photos/${cleanPath}`;
    }

    // Default to prepending uploads if not already there
    return `${BACKEND_URL}/uploads/${cleanPath}`;
};
