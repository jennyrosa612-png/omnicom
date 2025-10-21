import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useUser } from '@clerk/nextjs';

interface ReferralUser {
  id: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  profileImageUrl?: string;
  createdAt: string;
  used: boolean;
  hasDeposited: boolean;
  totalDeposited: number;
  depositCount: number;
}

interface ReferralData {
  referralCount: number;
  referralBalance: number;
  usedReferrals: number;
  referrals: ReferralUser[];
}

export const useReferrals = () => {
  const { user } = useUser();
  
  return useQuery<ReferralData>({
    queryKey: ['referrals', user?.id],
    queryFn: async () => {
      if (!user?.id) throw new Error('User not authenticated');
      
      const response = await fetch(`/api/referrals?userId=${user.id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch referral data');
      }
      return response.json();
    },
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};

export const useMarkReferralUsed = () => {
  const queryClient = useQueryClient();
  const { user } = useUser();
  
  return useMutation({
    mutationFn: async (referralId: string) => {
      const response = await fetch(`/api/referrals/${referralId}/mark-used`, {
        method: 'POST',
      });
      if (!response.ok) {
        throw new Error('Failed to mark referral as used');
      }
      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch referrals data
      queryClient.invalidateQueries({ queryKey: ['referrals', user?.id] });
    },
  });
};