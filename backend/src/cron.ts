import cron from 'node-cron';
// import { SchedulerService } from './services/scheduler.service';
// import { AutoCollectionService } from './services/auto-collection.service';

export function startCronJobs() {
    console.log('🕐 Cron jobs are currently disabled.');

    /*
    // Generate schedules daily at 00:01 (12:01 AM) for the next 14 days
    cron.schedule('1 0 * * *', async () => {
        console.log('[CRON] Running daily schedule generation...');
        try {
            await SchedulerService.generateUpcomingSchedules(14);
        } catch (error) {
            console.error('[CRON] Schedule generation failed:', error);
        }
    });

    // Generate collection records daily at 06:00 AM for today's schedules
    cron.schedule('0 6 * * *', async () => {
        console.log('[CRON] Running daily collection generation...');
        try {
            await AutoCollectionService.generateTodayCollections();
        } catch (error) {
            console.error('[CRON] Collection generation failed:', error);
        }
    });
    */
};
