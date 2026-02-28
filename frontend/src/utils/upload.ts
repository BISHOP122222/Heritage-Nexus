import { API_BASE_URL as API_URL } from '@/config';

export async function uploadImage(
    file: File,
    token: string | null,
    targetType?: 'USER' | 'RELATIVE' | 'MEMORY',
    targetId?: string
): Promise<string | null> {
    if (!token) {
        console.error('No token provided for upload');
        return null;
    }

    const formData = new FormData();
    formData.append('photo', file);
    if (targetType) formData.append('targetType', targetType);
    if (targetId) formData.append('targetId', targetId);

    try {
        const response = await fetch(`${API_URL}/upload`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Upload failed');
        }

        const data = await response.json();
        console.log('[UPLOAD] Success:', data.url);
        return data.url; // Returns the full URL from the backend
    } catch (error) {
        console.error('Error uploading image:', error);
        return null;
    }
}
