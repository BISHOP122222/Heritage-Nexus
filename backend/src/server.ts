import dotenv from 'dotenv';
dotenv.config();
console.log('=== HERITAGE SERVER STARTING (NEW VERSION) ===');

import app from './app';

import { startCronJobs } from './cron';

const PORT = process.env.PORT || 5000;

// Initialize Cron Jobs
// startCronJobs();

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

server.on('close', () => {
    console.log('[LIFECYCLE] Server closed');
});

server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`[CRITICAL] Port ${PORT} is already in use. Please kill the process using it.`);
    } else {
        console.error('[CRITICAL] Server failed to start:', err);
    }
    process.exit(1);
});

// Graceful Custom Shutdown
const gracefulShutdown = () => {
    console.log('Received kill signal, shutting down gracefully');
    server.close(() => {
        console.log('Closed out remaining connections');
        process.exit(0);
    });
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

// Global Error Handlers for debugging termination
process.on('uncaughtException', (err) => {
    console.error('[CRITICAL] Uncaught Exception:', err);
    // Give it a moment to log before exit
    setTimeout(() => process.exit(1), 1000);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('[CRITICAL] Unhandled Rejection at:', promise, 'reason:', reason);
    // Give it a moment to log before exit
    setTimeout(() => process.exit(1), 1000);
});
