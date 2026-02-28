import { Request, Response, NextFunction } from 'express';

/**
 * Recursively cleans string values in any object to prevent basic XSS
 * Focuses on stripping <script> tags and common event handlers
 */
const sanitize = (data: any): any => {
    if (typeof data === 'string') {
        // Remove <script> tags and their contents
        let cleaned = data.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gim, '');
        // Remove common event handlers (onmouseover, onclick, etc)
        cleaned = cleaned.replace(/on\w+="[^"]*"/gim, '');
        cleaned = cleaned.replace(/on\w+='[^']*'/gim, '');
        // Remove javascript: pseudo-protocol
        cleaned = cleaned.replace(/javascript:/gim, '');
        return cleaned;
    }

    if (Array.isArray(data)) {
        return data.map(item => sanitize(item));
    }

    if (data !== null && typeof data === 'object') {
        const sanitizedData: { [key: string]: any } = {};
        for (const key in data) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
                sanitizedData[key] = sanitize(data[key]);
            }
        }
        return sanitizedData;
    }

    return data;
};

export const xssSanitizer = (req: Request, res: Response, next: NextFunction) => {
    if (req.body) req.body = sanitize(req.body);

    // In Express 5, req.query and req.params are read-only getters.
    // We sanitize their contents instead of overwriting the objects.
    if (req.query) {
        const sanitizedQuery = sanitize(req.query);
        Object.keys(req.query).forEach(key => {
            (req.query as any)[key] = (sanitizedQuery as any)[key];
        });
    }

    if (req.params) {
        const sanitizedParams = sanitize(req.params);
        Object.keys(req.params).forEach(key => {
            (req.params as any)[key] = (sanitizedParams as any)[key];
        });
    }

    next();
};
