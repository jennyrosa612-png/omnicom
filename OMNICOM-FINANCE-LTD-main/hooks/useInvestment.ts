

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

interface Investment {
  planId: string;
  amount: number;
}

export function useCreateInvestment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Investment) => {
      const res = await fetch('/api/investment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error);
      }
      
      return res.json();
    },
    onSuccess: () => {
      toast.success('Investment activated successfully!');
      queryClient.invalidateQueries({ queryKey: ['balance'] });
      queryClient.invalidateQueries({ queryKey: ['investments'] });
      window.location.reload();
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to activate investment');
      window.location.reload();
    }
  });
}

export function useBalance() {
  return useQuery({
    queryKey: ['balance'],
    queryFn: async () => {
      const res = await fetch('/api/balance');
      if (!res.ok) {
        throw new Error('Failed to fetch balance');
      }
      return res.json();
    }
  });
}

export function useActiveInvestment() {
  return useQuery({
    queryKey: ['activeInvestment'],
    queryFn: async () => {
      const res = await fetch('/api/investments/active');
      if (!res.ok) {
        throw new Error('Failed to fetch active investment');
      }
      const data = await res.json();
      return data.activeInvestment;
    }
  });
}


export function useClaimDailyProfit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (investmentId: string) => {
      const res = await fetch('/api/investments/claim-daily-profit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ investmentId })
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error);
      }
      
      return res.json();
    },
    onSuccess: () => {
      toast.success('Daily profit claimed successfully!');
      queryClient.invalidateQueries({ queryKey: ['balance'] });
      queryClient.invalidateQueries({ queryKey: ['activeInvestment'] });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to claim daily profit');
    }
  });
}

export function useInvestment() {
  const investMutation = useCreateInvestment();
  const balanceQuery = useBalance();
  const activeInvestmentQuery = useActiveInvestment();
  const claimDailyProfitMutation = useClaimDailyProfit();

  return {
    investMutation,
    balance: balanceQuery.data,
    isLoading: balanceQuery.isLoading,
    activeInvestment: activeInvestmentQuery.data,
    isLoadingActiveInvestment: activeInvestmentQuery.isLoading,
    claimDailyProfitMutation
  };
}
