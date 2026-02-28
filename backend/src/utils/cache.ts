import NodeCache from 'node-cache';

// TTL of 1 hour by default
const cache = new NodeCache({ stdTTL: 3600, checkperiod: 600 });

export const cacheMiddleware = (duration: number) => {
    return (req: any, res: any, next: any) => {
        // GLOBAL CACHE DISABLE FOR DEBUGGING
        console.log(`[CACHE] FORCE_SKIP: ${req.url}`);
        return next();
    };
};

export default cache;
