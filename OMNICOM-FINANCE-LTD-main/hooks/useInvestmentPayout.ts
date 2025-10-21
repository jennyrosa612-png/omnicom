import { useCallback, useEffect } from 'react';
import { toast } from 'sonner';

interface UseInvestmentPayoutOptions {
  polling?: boolean;
  intervalMs?: number;
}

export function useInvestmentPayout(options: UseInvestmentPayoutOptions = { polling: true, intervalMs: 60000 }) {
  const { polling = true, intervalMs = 60000 } = options;

  // Call this to payout a completed investment
  const payoutInvestment = useCallback(async (investmentId: string) => {
    try {
      const res = await fetch('/api/investment', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ investmentId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to payout investment');
      toast.success('Investment payout completed!');
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Failed to payout investment');
      return false;
    }
  }, []);

  // Poll for completed investments and auto-payout
  useEffect(() => {
    if (!polling) return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch('/api/investment');
        const data = await res.json();
        if (res.ok && Array.isArray(data.investments)) {
          const now = new Date();
          for (const inv of data.investments) {
            if (inv.status === 'active' && new Date(inv.endDate) <= now) {
              // Auto payout
              const result = await payoutInvestment(inv.id);
              if (result) {
                toast.success(`Auto-payout completed for investment ${inv.id}`);
              }
            }
          }
        }
      } catch (err) {
        // Optionally toast or log
      }
    }, intervalMs);
    return () => clearInterval(interval);
  }, [polling, intervalMs, payoutInvestment]);

  return { payoutInvestment };
} 