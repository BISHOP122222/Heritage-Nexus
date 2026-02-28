import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import hpp from 'hpp';
import { errorHandler } from './middleware/errorHandler';
import router from './routes';
import { apiLimiter, authLimiter } from './middleware/rateLimiter';
import { xssSanitizer } from './middleware/xssSanitizer';
import { hideExtensions } from './middleware/hideExtensions';
import compression from 'compression';

const app = express();

// Security Config
app.disable('x-powered-by');
app.use(compression());
app.use(hideExtensions);

// Request Logger
app.use((req, res, next) => {
    console.log(`[REQUEST] ${req.method} ${req.url}`);
    next();
});

// Security Middlewares
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"], // Removed 'unsafe-inline' for better security
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "*"],
            connectSrc: ["'self'", process.env.Frontend_URL || 'http://localhost:5173'], // Restrict to trusted origins
            fontSrc: ["'self'", "https:", "data:"],
            objectSrc: ["'none'"], // Prevent plugins
            upgradeInsecureRequests: [],
        },
    },
}));

app.use(cors({
    origin: process.env.Frontend_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json({ limit: '10kb' })); // Limit body size to prevent volumetric attacks
app.use(hpp()); // Prevent HTTP Parameter Pollution
app.use(xssSanitizer);

// Rate Limiting applied to all API routes
app.use('/api/', apiLimiter);
// Stricter limiting for auth
app.use('/api/auth/', authLimiter);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', signature: 'HERITAGE_V1', timestamp: new Date(), uptime: process.uptime() });
});

app.get('/', (req, res) => res.json({ message: 'Heritage API' }));

// Static files for uploads
const uploadsPath = path.resolve(process.cwd(), 'uploads');
if (!require('fs').existsSync(uploadsPath)) {
    require('fs').mkdirSync(uploadsPath, { recursive: true });
}
console.log(`[SERVER] Serving static files from: ${uploadsPath}`);
app.use('/uploads', express.static(uploadsPath));

// Routes
// app.use('/api', router); // This line is replaced by specific routes
app.use('/api', router);

// Error Handler
app.use(errorHandler);

export default app;
