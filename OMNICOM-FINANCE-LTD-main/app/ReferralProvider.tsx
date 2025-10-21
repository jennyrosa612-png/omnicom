'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

interface ReferralContextType {
  referralId: string | null;
  setReferralId: (id: string | null) => void;
  isProcessing: boolean;
}

const ReferralContext = createContext<ReferralContextType>({
  referralId: null,
  setReferralId: () => {},
  isProcessing: false,
});

export function ReferralProvider({ children }: { children: React.ReactNode }) {
  const [referralId, setReferralId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const validateReferralId = (ref: string) => {
    // Check if it looks like a valid username (alphanumeric, no spaces, reasonable length)
    if (!ref || ref.trim().length === 0) {
      return { valid: false, message: 'Referral ID cannot be empty' };
    }
    
    if (ref.trim().length < 3 || ref.trim().length > 20) {
      return { valid: false, message: 'Referral ID should be between 3 and 20 characters' };
    }
    
    // Allow alphanumeric characters, underscores, and hyphens
    if (!/^[a-zA-Z0-9_-]+$/.test(ref.trim())) {
      return { valid: false, message: 'Referral ID can only contain letters, numbers, underscores, and hyphens' };
    }
    
    return { valid: true, message: 'Valid referral ID' };
  };

  const createReferral = async (ref: string) => {
    setIsProcessing(true);
    
    // Validate referral ID format first
    const validation = validateReferralId(ref);
    if (!validation.valid) {
      toast.error(validation.message, { duration: 4000 });
      setIsProcessing(false);
      return;
    }
    
    toast.info('Processing your referral...', {
      duration: 2000,
    });
    console.log('Processing referral with ID:', ref);
    try {
      const response = await fetch('/api/referrals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ referralId: ref }),
      });
      const data = await response.json();
      console.log('Referral API response:', data);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Referral user "${ref}" not found. Please check the username and try again.`);
        }
        throw new Error(data.error || 'Failed to process referral');
      }
      localStorage.removeItem('referral');
      setReferralId(null);
      
      // Clear referral from URL parameters
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.delete('ref');
        url.searchParams.delete('referral');
        url.searchParams.delete('referralId');
        window.history.replaceState({}, '', url.toString());
      }
      
      toast.success('Referral processed successfully', {
        duration: 3000,
      });
      console.log('Referral processed successfully, removed from localStorage and URL');
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message, {
          duration: 4000,
        });
        console.log('Referral processing error:', error.message);
      } else {
        toast.error('Failed to process referral', {
          duration: 4000,
        });
        console.log('Referral processing error: unknown error');
      }
      setReferralId(ref);
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    const ref = localStorage.getItem('referral');
    const processedFlag = localStorage.getItem('referral_processed');
    console.log('ReferralProvider: referral from localStorage:', ref);
    console.log('ReferralProvider: referral processed flag:', processedFlag);
    
    if (ref && !processedFlag) {
      toast.info('Referral link detected!', {
        duration: 3000,
      });
      console.log('Toast: Referral link detected!');
      setReferralId(ref);
      if (!isProcessing) {
        createReferral(ref);
      }
    } else if (processedFlag) {
      // Clear the processed flag if it exists
      localStorage.removeItem('referral_processed');
      console.log('ReferralProvider: Cleared processed flag');
    } else {
      console.log('ReferralProvider: No referral found in localStorage');
    }
  }, []);

  return (
    <ReferralContext.Provider value={{ referralId, setReferralId, isProcessing }}>
      {children}
    </ReferralContext.Provider>
  );
}

export const useReferral = () => {
  const context = useContext(ReferralContext);
  if (context === undefined) {
    throw new Error('useReferral must be used within a ReferralProvider');
  }
  return context;
};

// --- ReferralRewardProvider ---
interface ReferralRewardContextType {
  rewardGiven: boolean;
}

const ReferralRewardContext = createContext<ReferralRewardContextType>({
  rewardGiven: false,
});

export function ReferralRewardProvider({ children }: { children: React.ReactNode }) {
  const [rewardGiven, setRewardGiven] = useState(false);

  useEffect(() => {
    async function checkAndRewardReferral() {
      try {
        // 1. Get current user info
        const userRes = await fetch('/api/user-profile');
        const user = await userRes.json();
        if (!user?.id) {
          console.log('ReferralRewardProvider: No user logged in');
          return;
        }
        console.log('ReferralRewardProvider: Current user:', user.id);

        // 2. Check if user was referred and referral is not used
        const referralRes = await fetch(`/api/referrals?referredUserId=${user.id}`);
        if (!referralRes.ok) {
          if (referralRes.status === 404) {
            console.log('ReferralRewardProvider: No referral found for user - user was not referred');
            return;
          }
          console.log('ReferralRewardProvider: Error fetching referral:', referralRes.status);
          return;
        }
        
        const referral = await referralRes.json();
        if (!referral?.referrerId) {
          console.log('ReferralRewardProvider: No referral found for user');
          return;
        }
        if (referral.used) {
          console.log('ReferralRewardProvider: Referral already used');
          return;
        }
        console.log('ReferralRewardProvider: Referral found:', referral);

        // 3. Check if referred user has made a deposit
        const depositRes = await fetch(`/api/deposits?userId=${user.id}`);
        if (!depositRes.ok) {
          console.log('ReferralRewardProvider: Error fetching deposits:', depositRes.status);
          return;
        }
        
        const deposits = await depositRes.json();
        if (!Array.isArray(deposits) || deposits.length === 0) {
          console.log('ReferralRewardProvider: No deposits found for referred user');
          return;
        }
        // Only consider the first deposit
        const firstDeposit = deposits[0];
        if (!firstDeposit || !firstDeposit.amount) {
          console.log('ReferralRewardProvider: First deposit missing or invalid');
          return;
        }
        console.log('ReferralRewardProvider: First deposit:', firstDeposit.amount);

        // 4. Add 5% of first deposit to referrer's balance
        const reward = Number(firstDeposit.amount) * 0.05;
        const rewardRes = await fetch(`/api/users/${referral.referrerId}/balance`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: reward, reason: 'Referral reward' }),
        });
        if (!rewardRes.ok) {
          console.log('ReferralRewardProvider: Failed to add reward to referrer balance');
          return;
        }
        console.log(`ReferralRewardProvider: Added reward (${reward}) to referrer (${referral.referrerId})`);
        toast.success('Referral reward given to your referrer!');

        // 5. Mark referral as used
        const markRes = await fetch(`/api/referrals/${referral.id}/mark-used`, { method: 'POST' });
        if (!markRes.ok) {
          console.log('ReferralRewardProvider: Failed to mark referral as used');
          return;
        }
        console.log('ReferralRewardProvider: Referral marked as used');
        setRewardGiven(true);
      } catch (err) {
        console.log('ReferralRewardProvider: Error', err);
      }
    }
    checkAndRewardReferral();
  }, []);

  return (
    <ReferralRewardContext.Provider value={{ rewardGiven }}>
      {children}
    </ReferralRewardContext.Provider>
  );
}

export const useReferralReward = () => useContext(ReferralRewardContext);
