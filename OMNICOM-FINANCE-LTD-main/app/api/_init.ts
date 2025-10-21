// app/api/_init.ts
import { startInvestmentProcessor, processBacklogInvestments } from '@/jobs/processInvestments';

// Only run in production
if (process.env.NODE_ENV === 'production') {
  // Process any missed payments first
  processBacklogInvestments()
    .then(() => {
      console.log('Backlog processing completed');
      // Start regular processing
      startInvestmentProcessor();
    })
    .catch(error => {
      console.error('Failed to process backlog:', error);
      // Start regular processing anyway
      startInvestmentProcessor();
    });
}
