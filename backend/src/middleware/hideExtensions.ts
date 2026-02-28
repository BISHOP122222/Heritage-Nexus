import { Request, Response, NextFunction } from 'express';

/**
 * Middleware to enforce clean URLs by stripping extensions from requests.
 * Redirects /api/resource.json to /api/resource
 */
export const hideExtensions = (req: Request, res: Response, next: NextFunction) => {
    // Skip for static uploads
    if (req.path.startsWith('/uploads')) {
        return next();
    }

    const dotIndex = req.path.lastIndexOf('.');
    const lastSlashIndex = req.path.lastIndexOf('/');

    // If there's a dot after the last slash, it's likely an extension
    if (dotIndex > lastSlashIndex) {
        const extension = req.path.slice(dotIndex);
        const cleanPath = req.path.slice(0, dotIndex);

        // Common extensions to strip
        const forbiddenExtensions = ['.html', '.php', '.asp', '.aspx', '.js', '.ts', '.json', '.xml'];

        if (forbiddenExtensions.includes(extension.toLowerCase())) {
            console.log(`[SECURITY] Stripping extension ${extension} from ${req.path}`);
            // In a production app, we would redirect. Here we just strip for the rest of the pipeline
            req.url = cleanPath + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '');
        }
    }

    next();
};
