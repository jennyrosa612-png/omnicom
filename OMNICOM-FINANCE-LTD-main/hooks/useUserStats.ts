import { useQuery } from '@tanstack/react-query';

interface UserStats {
  balance: string;
  totalInvestments: string;
  investmentCount: number;
  totalWithdrawals: string;
  withdrawalCount: number;
}

export function useUserStats() {
  return useQuery<UserStats>({
    queryKey: ['userStats'],
    queryFn: async () => {
      const res = await fetch('/api/user-stats');
      if (!res.ok) {
        throw new Error('Failed to fetch user statistics');
      }
      return res.json();
    },
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 10000, // Consider data stale after 10 seconds
  });
}